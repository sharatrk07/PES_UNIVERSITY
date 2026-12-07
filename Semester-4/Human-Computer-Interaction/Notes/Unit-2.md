# Model-Based Design

---

## 🧭 Objective

In traditional interactive system design (ISLC), steps like requirement gathering, prototyping, and user evaluation are iterative and costly. Model-based design offers an efficient alternative. It minimizes repeated user involvement by simulating human interaction using well-researched models. This unit explores these models to understand how they streamline HCI design and evaluation.

Model-based design is especially useful when aligned with the **User-Centered Design (UCD)** process introduced in Unit 1. UCD emphasises the importance of understanding user needs throughout the design process. Model-based design complements this by providing a way to simulate and analyze user behaviour in advance, thus **saving time, reducing cost**, and **minimising user fatigue** in repeated usability testing.

---

## 🧠 What is a Model in HCI?

A model in HCI is a representation of a user's interactive behaviour, typically derived from empirical studies. It generalises how an average user might behave under specific assumptions. These models capture actions, thoughts, and decision-making patterns, providing designers with a way to simulate user interaction without direct user involvement. Instead of working with individuals, designers rely on these generalised representations to guide their design process.

In the context of the **Interactive System Lifecycle (ISLC)**, introduced in Unit 1, models are particularly valuable during the analysis, design, and evaluation phases. Rather than repeatedly involving real users, these models provide a reference for how users are likely to behave, allowing quicker and more refined iterations.

---

## 🎯 Motivation for Model-Based Design

User requirement gathering and iterative evaluation are time-consuming and expensive. If designers had a reliable model of user behaviour, they could bypass some of these stages. For example, instead of observing users directly, a model can predict how a user would interact with a system. This shift allows multiple design alternatives to be tested against user models before involving real users, thus saving time and effort in the early stages.

As discussed in Unit 1, **Usability Engineering (UE)** focuses on the 5Es: Effective, Efficient, Error-free, Easy to use, and Enjoyable. Model-based design directly supports these goals by evaluating designs through simulations. These models ensure systems are functionally sound and cognitively appropriate **before** developers invest heavily in prototypes or code.

---

## 🧩 Types of Models in HCI

### 🔹 Descriptive/Prescriptive Models

These models explain user behaviour qualitatively. For example, Norman's Model of Interaction (covered in Unit 3) outlines mental steps in human-computer interaction, helping designers follow best practices. They're used to **formulate interface design guidelines** and are often referenced during the requirement analysis and early design stages of the ISLC.

### 🔹 Predictive Engineering Models

These models quantify user behaviour, allowing designers to **calculate performance metrics** such as task completion time. A prime example is the **GOMS family** of models, which is central to this unit.

#### Types within Predictive Models:

1. **Formal (System) Models** – Focus on system behaviour and interface states.
    
2. **Cognitive (User) Models** – Model internal user thought processes.
    
3. **Syndetic Models** – Combine system and user behaviour modeling.

These models are particularly powerful when integrated with **UCD evaluation phases**. For example, rather than conducting costly user testing for every small design update, predictive models can quickly estimate usability impacts.

---

## ⌨️ GOMS Family of Models

### 🔸 Keystroke-Level Model (KLM)

KLM is a foundational predictive model that estimates task time by decomposing an interaction into atomic actions or "operators" like keystrokes (K), mouse moves (P), mental preparation (M), and system response (R). These operators have predefined average times based on user studies. KLM is useful for modeling tasks performed by **expert users** and assumes error-free execution. It simplifies complex interactions into a sequence of measurable steps.

**Limitations**:

- Models only **expert behaviour**
    
- Cannot account for **errors or learning curves**
    
- Effective only for **representative tasks**

As emphasized in Unit 1, designing for users of varying experience levels requires deeper models like CMN-GOMS, which handle cognitive complexity.

---

### 🔸 (CMN) GOMS

Named after Card, Moran, and Newell, this model introduces a **hierarchical structure** to user interaction. Rather than linear sequences (like KLM), it defines:

- **Goals**: High-level intentions
    
- **Operators**: Atomic actions
    
- **Methods**: Sequences of actions to achieve sub-goals
    
- **Selection Rules**: Criteria to choose among alternative methods
    

It allows multiple strategies for a task, simulating more realistic, logical human behaviour. The hierarchical structure also helps visualize cognitive complexity in task execution. It’s particularly useful in comparing design alternatives based on both **task depth** and **completion time**.

---

## 🧍 Individual Models of Human Factors

These are cognitive models focused on specific aspects of human behaviour such as motor movement or decision-making. They include:

### 🔹 Fitts’ Law

This law predicts the time required for a user to move to and select a target, based on:

- **D (Distance)** to target
    
- **W (Width)** of target

Formula: `ID = log2(D/W + 1)`

From this, we derive **Throughput (TP)**: `TP = ID / MT`, a measure of user efficiency under a test condition (e.g., with a mouse or touchpad). TP helps compare devices and interface designs in terms of how quickly and accurately users can perform tasks.

**Design Implications**:

- Useful in comparing devices (mouse vs touchpad)
    
- Guides layout spacing and target sizing for better usability

### 🔹 Hick-Hyman Law

This law models **reaction time (RT)** when users face multiple choices. It quantifies how decision time increases with the number of equally probable options:

Formula: `T = k * log2(N)` (N = number of choices)

Used in interface design to optimize menus and decision-making workflows. The more options presented, the longer it takes to choose, hence limiting choices or categorizing them helps improve efficiency.

These models align directly with the **cognitive processing concepts** covered in Unit 1, such as perception, attention, and reasoning.

---

## 🧪 Case Study: Virtual Keyboard Design

Designing an optimal layout for a virtual keyboard (VK) involves predicting efficient typing for single-hand use. Rather than test millions of layouts manually, a **model-based approach** is adopted:

- **Task**: Typing representative strings.
    
- **Data Source**: Corpus-based language models using unigram/bigram frequency.
    
- **Evaluation**: Using GOMS/KLM models to estimate typing times for layouts.
    

**Cross-Entropy** helps select representative text from a corpus by comparing language distributions.

This case study highlights how **model-based evaluation and linguistic modeling** integrate seamlessly with ISLC and UCD strategies.

---

## ✅ Final Takeaways

|Concept| Summary                                                                                 |
|---|---|
|Model-Based Design| Reduces reliance on real user testing by using behaviour models. Complements UCD.       |
|KLM| Estimates task time using operator sequences. Simple, for expert users.                 |
|CMN-GOMS| Hierarchical task modeling using goals, methods, and rules. More flexible than KLM.     |
|Fitts’ Law| Predicts motor movement time based on distance and size of target.                      |
|Hick-Hyman Law| Models decision-making time in the presence of multiple choices.                        |
|Corpus + Cross-Entropy| Selects realistic test strings for input evaluation. Useful in keyboard layout testing. |

---

Model-based design is not a replacement for UCD or ISLC but a **powerful enhancement** to them. It brings structure, repeatability, and quantitative reasoning to the subjective and variable process of human interaction design.