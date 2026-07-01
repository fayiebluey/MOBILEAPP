import React, { Component } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  SafeAreaView 
} from 'react-native';

// ==========================================
// OOP Controller & Core Logic Classes
// ==========================================

class EventLogger {
  constructor(updateUiCallback) {
    this.updateUiCallback = updateUiCallback;
    this.logs = [];
  }

  logEvent(eventType, details) {
    const timestamp = new Date().toLocaleTimeString();
    const logMessage = `[${timestamp}] ${eventType}: ${details}`;
    
    // Add new log to the start of the array to see recent events first
    this.logs = [logMessage, ...this.logs];
    
    // Trigger the UI callback to re-render with new logs
    this.updateUiCallback(this.logs);
  }
}

class KeyboardController {
  constructor(logger) {
    this.logger = logger;
  }

  validateInput(text) {
    if (!text || text.trim() === "") {
      return "Error: Input cannot be empty";
    }
    if (text.length < 3) {
      return "Error: Input too short (Min 3 chars)";
    }
    return "Valid";
  }

  handleSubmit(text, clearInputCallback) {
    const validationStatus = this.validateInput(text);
    this.logger.logEvent("Keyboard Input", `Submitted: "${text}" | Status: ${validationStatus}`);
    
    if (validationStatus === "Valid") {
      clearInputCallback(); // Clear text field on success
    }
  }
}

class GestureController {
  constructor(logger) {
    this.logger = logger;
  }

  onTap() {
    this.logger.logEvent("Touch Gesture", "Single Tap Detected");
  }

  onLongPress() {
    this.logger.logEvent("Touch Gesture", "Long Press -> Context Menu Launched");
  }

  onSwipe(direction) {
    this.logger.logEvent("Touch Gesture", `Swipe ${direction.toUpperCase()} detected`);
  }
}

// ==========================================
// Main Class-Based React Native Mobile App Layout
// ==========================================

export default class App extends Component {
  constructor(props) {
    super(props);
    
    // Component State holds UI data
    this.state = {
      inputText: '',
      displayLogs: []
    };

    // Instantiate OOP core logic classes and inject logger dependency [cite: 5, 8]
    this.logger = new EventLogger((updatedLogs) => {
      this.setState({ displayLogs: updatedLogs });
    });
    
    this.keyboardController = new KeyboardController(this.logger);
    this.gestureController = new GestureController(this.logger);
  }

  render() {
    return (
      <SafeAreaView style={styles.container}>
        {/* Title Header */}
        <Text style={styles.header}>BIT4107 Input Handler</Text>

        {/* 1. Keyboard Input Area */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Keyboard & Input Validation</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Type data here..."
              placeholderTextColor="#999"
              value={this.state.inputText}
              onChangeText={(text) => this.setState({ inputText: text })}
            />
            <TouchableOpacity 
              style={styles.submitButton}
              onPress={() => this.keyboardController.handleSubmit(
                this.state.inputText, 
                () => this.setState({ inputText: '' })
              )}
            >
              <Text style={styles.buttonText}>Submit</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 2. Touch Gestures Interactive Simulation Layout */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Simulated Mobile Touch Gestures</Text>
          <View style={styles.grid}>
            <TouchableOpacity 
              style={styles.gestureButton} 
              onPress={() => this.gestureController.onTap()}
            >
              <Text style={styles.btnText}>Tap Screen</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.gestureButton} 
              onLongPress={() => this.gestureController.onLongPress()}
            >
              <Text style={styles.btnText}>Long Press</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.gestureButton} 
              onPress={() => this.gestureController.onSwipe("left")}
            >
              <Text style={styles.btnText}>Swipe Left</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.gestureButton} 
              onPress={() => this.gestureController.onSwipe("right")}
            >
              <Text style={styles.btnText}>Swipe Right</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 3. Real-Time Application Event Logs Dashboard */}
        <View style={[styles.card, { flex: 1 }]}>
          <Text style={styles.sectionTitle}>Live Event Logs History</Text>
          <ScrollView style={styles.logContainer}>
            {this.state.displayLogs.length === 0 ? (
              <Text style={styles.emptyLogText}>Interact with the app to generate logs...</Text>
            ) : (
              this.state.displayLogs.map((log, index) => (
                <Text key={index} style={styles.logText}>{log}</Text>
              ))
            )}
          </ScrollView>
        </View>
      </SafeAreaView>
    );
  }
}

// Stylesheet mapping for Mobile UI
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6fa',
    paddingHorizontal: 15,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
    color: '#2f3640',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#7f8c8d',
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  inputContainer: {
    flexDirection: 'row',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#dcdde1',
    borderRadius: 6,
    paddingHorizontal: 12,
    height: 45,
    color: '#2f3640',
  },
  submitButton: {
    backgroundColor: '#4cd137',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
    marginLeft: 10,
    paddingHorizontal: 20,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gestureButton: {
    backgroundColor: '#00a8ff',
    width: '48%',
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
    marginBottom: 10,
  },
  btnText: {
    color: '#fff',
    fontWeight: '500',
  },
  logContainer: {
    flex: 1,
    backgroundColor: '#2f3640',
    borderRadius: 6,
    padding: 10,
  },
  logText: {
    color: '#4cd137',
    fontFamily: 'Courier',
    fontSize: 12,
    marginBottom: 6,
  },
  emptyLogText: {
    color: '#718093',
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 20,
  }
});