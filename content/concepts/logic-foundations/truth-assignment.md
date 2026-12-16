---
title: 진릿값 할당과 논리식의 진릿값
title_en: Truth Assignment and the Truth Value of a Formula
aliases: [진릿값 할당, 값 매김, 할당, 논리식의 진릿값, 만족, truth assignment, valuation, satisfaction]
kind: definition
field: logic-foundations
msc: ["03B05"]
level: intro
summary: 명제 변수마다 참 T 나 거짓 F 를 주는 함수를 진릿값 할당이라 하고, 논리식 위의 재귀로 그것을 모든 명제 논리식으로 넓혀 논리식의 진릿값을 정한다. 진릿값이 T 이면 할당이 논리식을 만족한다고 하고, 논리식의 집합의 모든 원소를 만족하면 그 집합을 만족한다고 한다.
requires: [propositional-formula, recursion-on-propositional-formulas, number-of-functions, adding-or-removing-an-element, function, cartesian-product, set-operations, subset, proposition, logical-connectives, conditional-statement]
sources:
  - ref: open-logic-project-text
    loc: "Valuations and Satisfaction 절(명제 논리), Definition valuations, 평가 함수의 정의, 진리표의 설명 문단, Definition Satisfaction, Proposition sat-value, content/propositional-logic/syntax-and-semantics/valuations-sat.tex:13–117, 145–195"
    checked: original
    note: "출처는 진릿값 할당(valuation)을 명제 변수에서 {T, F} 로의 함수로 정의하고(13–19행), 평가 함수 v̄ 를 논리식의 경우마다 'inductively' 정의한다(21–57행). 이 항목은 거짓 상수, 부정, 논리곱, 논리합, 조건문의 줄을 켠 판으로 읽었다. 출처의 ⊤ 와 ↔ 의 줄(태그 prvTrue, prvIff)은 이 사이트에서 줄임말이므로 정의에 넣지 않았고, 그 값은 (2)의 (i), (vii)로 증명했다. 출처는 T, F 가 무엇인지 정하지 않는다. 이 항목은 정수 1, 0 으로 두었다. 출처는 만족 v ⊨ A 를 따로 귀납으로 정의하고(145–183행) v ⊨ A 와 v̄(A) = T 가 동치라는 것을 Proposition sat-value 로 두고(185–187행), 증명은 'By induction on A' 한 줄이며(189–191행) 연습문제로 낸다(193–195행). 집합 Γ 를 만족한다는 것을 모든 원소를 만족한다는 것으로 정하는 것(181–182행)은 이 항목의 정의와 같고, 반례 '집합을 만족하지 않는 것과 원소를 모두 만족하지 않는 것'과 확인 질문 '할당 $v$가 $v \\models \\{A, B\\}$이면 $v \\models (A \\land B)$인가?'가 이 정의에 관한 것이다. 이 항목은 v ⊨ A 를 v̄(A) = T 로 정의했으므로 그 명제가 정의가 되고, 출처의 만족의 정의의 각 경우가 (2)가 된다. 진리표(59–117행)는 (1)의 표와 같다. 출처의 명제 변수는 p_0 부터이고 이 사이트는 p_1 부터이다. 출처의 The Material Conditional 절(content/counterfactuals/introduction/material-conditional.tex:21–27)도 v ⊨ A → B 를 (2)의 (vi)과 같은 조건으로 정한다. 예시 '거짓 상수만 있는 논리식'의 (⊥ → p_3) 은 출처의 공리 체계의 공리 꼴 ⊥ → A(Axioms and Rules for the Propositional Connectives 절, Definition Axioms, content/first-order-logic/axiomatic-deduction/axioms-rules-propositional.tex:30)와 같은 꼴이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처 부정 주장 재검색, 빈 변수 집합의 진리표 경계)"
updated: 2026-12-16
---

:::statement
명제 논리의 기호, $\mathrm{PVar}$, $\mathrm{Frm}$, 보통 표기와 줄임말 $\top$, $(A \leftrightarrow B)$는 [[propositional-formula|명제 논리식]]의 것이고, 논리식 위의 재귀 (3)은 [[recursion-on-propositional-formulas|명제 논리식 위의 재귀]]의 것이다. 함수 전체의 집합 $B^A$는 [[number-of-functions|함수의 개수]]의 것이고, 함수의 제한 $f|_X$는 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 것이다. 아래에서 $A$, $B$는 논리식이고 $\ast$는 두 자리 연결사 $\land$, $\lor$, $\to$ 가운데 하나이다.

**진릿값.** 이 강의에서 **참** $T$와 **거짓** $F$는 정수 $1$과 $0$으로 둔다. 그래서 $T \ne F$이다. $\{T, F\}$의 원소를 **진릿값**(truth value)이라 한다. [[proposition|명제]]의 진릿값과 같은 글자를 쓰지만, 여기서 $T$, $F$는 아래에서 정하는 함수가 갖는 값이고 계산에는 쓰지 않는다.

**진릿값 할당.** 함수 $v : \mathrm{PVar} \to \{T, F\}$를 **진릿값 할당**(truth assignment, valuation), 줄여서 **할당**이라 한다. 할당 전체의 집합은 $\{T, F\}^{\mathrm{PVar}}$이다.

**논리식의 진릿값.** 함수 $N : \{T, F\} \to \{T, F\}$와 두 자리 연결사마다 함수 $M_\ast : \{T, F\} \times \{T, F\} \to \{T, F\}$를 다음 표로 정한다. 둘째 표의 $M_\ast$ 칸에는 그 줄의 $a$, $b$에서의 값 $M_\ast(a, b)$를 적었다.

| $a$ | $N(a)$ |
|:---:|:---:|
| $T$ | $F$ |
| $F$ | $T$ |

| $a$ | $b$ | $M_\land$ | $M_\lor$ | $M_\to$ |
|:---:|:---:|:---:|:---:|:---:|
| $T$ | $T$ | $T$ | $T$ | $T$ |
| $T$ | $F$ | $F$ | $T$ | $F$ |
| $F$ | $T$ | $F$ | $T$ | $T$ |
| $F$ | $F$ | $F$ | $F$ | $T$ |

할당 $v$에 대하여, 논리식 위의 재귀 (3)을 $Y = \{T, F\}$, $y_\bot = F$, 명제 변수에서의 값 $v$, 그리고 위의 $N$, $M_\ast$로 써서 얻는 함수를 $\overline{v} : \mathrm{Frm} \to \{T, F\}$로 쓰고, $\overline{v}(A)$를 할당 $v$에서 $A$의 **진릿값**이라 한다. 윗줄은 켤레복소수나 닫힘의 기호가 아니다.

**만족.** $\overline{v}(A) = T$일 때 $v$가 $A$를 **만족한다**(satisfies)고 하고 $v \models A$로 쓴다. 그렇지 않을 때, 곧 $\overline{v}(A) = F$일 때 $v \not\models A$로 쓴다. $\Gamma \subseteq \mathrm{Frm}$일 때 $\Gamma$의 모든 원소 $A$에서 $v \models A$이면 $v$가 $\Gamma$를 **만족한다**고 하고 $v \models \Gamma$로 쓴다. 그렇지 않으면 $v \not\models \Gamma$로 쓴다.

다음이 성립한다. 아래에서 $v$는 할당이고 $\Gamma$, $\Delta$는 $\mathrm{Frm}$의 부분집합이다.

1. (재귀식) $\overline{v}$는 모든 명제 변수 $p_n$, 모든 논리식 $A$, $B$와 모든 $\ast$에서
   $$
   \begin{gathered}
   \overline{v}(\bot) = F, \quad \overline{v}(p_n) = v(p_n), \\
   \overline{v}(\neg A) = N\bigl(\overline{v}(A)\bigr), \\
   \overline{v}\bigl((A \ast B)\bigr) = M_\ast\bigl(\overline{v}(A), \overline{v}(B)\bigr)
   \end{gathered}
   $$
   를 만족하는 $\mathrm{Frm}$에서 $\{T, F\}$로의 함수 가운데 하나뿐인 것이다.
2. (만족의 조건)
   - (i) $v \not\models \bot$이고 $v \models \top$이다.
   - (ii) $v \models p_n$인 것은 정확히 $v(p_n) = T$일 때이다.
   - (iii) $v \models \neg A$인 것은 정확히 $v \not\models A$일 때이다. 그래서 $v \models A$와 $v \models \neg A$ 가운데 정확히 하나가 성립한다.
   - (iv) $v \models (A \land B)$인 것은 정확히 $v \models A$이고 $v \models B$일 때이다.
   - (v) $v \models (A \lor B)$인 것은 정확히 $v \models A$이거나 $v \models B$일 때이다.
   - (vi) $v \models (A \to B)$인 것은 정확히 $v \not\models A$이거나 $v \models B$일 때이다.
   - (vii) $v \models (A \leftrightarrow B)$인 것은 정확히 $\overline{v}(A) = \overline{v}(B)$일 때이다.
3. (집합의 만족) 모든 할당이 $\emptyset$을 만족한다. $v \models \{A\}$인 것은 정확히 $v \models A$일 때이다. $\Gamma \subseteq \Delta$이고 $v \models \Delta$이면 $v \models \Gamma$이다. $v \models \Gamma \cup \Delta$인 것은 정확히 $v \models \Gamma$이고 $v \models \Delta$일 때이다.
4. (값을 바꾼 할당) $S \subseteq \mathrm{PVar}$이고 $g : S \to \{T, F\}$가 함수이면, 할당 $v$마다
   $$
   g \cup v|_{\mathrm{PVar} - S}
   $$
   는 할당이고, $S$의 원소에서는 $g$와 같은 값을, $\mathrm{PVar} - S$의 원소에서는 $v$와 같은 값을 갖는다. 모든 명제 변수에서 값이 $F$인 함수 $\mathrm{PVar} \times \{F\}$는 할당이다. 그래서 할당이 있고, $g : S \to \{T, F\}$마다 $v|_S = g$인 할당 $v$가 있다.

위의 두 표는 [[logical-connectives|논리 연결사]]의 $\lnot P$, $P \land Q$, $P \lor Q$의 진리표와 [[conditional-statement|조건문]] $P \Rightarrow Q$의 진리표에서 $P$, $Q$의 진릿값을 $a$, $b$로 바꾼 것과 같다.
:::

:::english
The symbols, $\mathrm{PVar}$, $\mathrm{Frm}$, the usual notation and the abbreviations $\top$ and $(A \leftrightarrow B)$ are as in "propositional formula", and recursion (3) is that of "recursion on propositional formulas". The set $B^A$ of functions is as in "number of functions", and the restriction $f|_X$ is as in "adding or removing an element". Below, $A$, $B$ are formulas and $\ast$ is one of the two-place connectives $\land$, $\lor$, $\to$.

**Truth values.** In this course **true** $T$ and **false** $F$ are the integers $1$ and $0$, so $T \ne F$. The elements of $\{T, F\}$ are the **truth values**. The letters are those used for truth values of statements, but here $T$ and $F$ are values of the functions defined below and are not used for calculation.

**Truth assignment.** A function $v : \mathrm{PVar} \to \{T, F\}$ is a **truth assignment** (valuation), or an **assignment** for short. The set of all assignments is $\{T, F\}^{\mathrm{PVar}}$.

**Truth value of a formula.** Define $N : \{T, F\} \to \{T, F\}$ and, for each two-place connective, $M_\ast : \{T, F\} \times \{T, F\} \to \{T, F\}$ by the tables above; in the second table the column of $M_\ast$ lists $M_\ast(a, b)$ for the $a$, $b$ of that row. For an assignment $v$, the function obtained from recursion (3) with $Y = \{T, F\}$, $y_\bot = F$, value $v$ on the variables, and the above $N$, $M_\ast$ is written $\overline{v} : \mathrm{Frm} \to \{T, F\}$, and $\overline{v}(A)$ is the **truth value** of $A$ under $v$. The bar is not complex conjugation or closure.

**Satisfaction.** If $\overline{v}(A) = T$, then $v$ **satisfies** $A$, written $v \models A$; otherwise, that is, if $\overline{v}(A) = F$, we write $v \not\models A$. For $\Gamma \subseteq \mathrm{Frm}$, if $v \models A$ for every $A \in \Gamma$, then $v$ **satisfies** $\Gamma$, written $v \models \Gamma$; otherwise $v \not\models \Gamma$.

The following hold, where $v$ is an assignment and $\Gamma$, $\Delta$ are subsets of $\mathrm{Frm}$.

1. (Recursive equations) $\overline{v}$ is the unique function from $\mathrm{Frm}$ to $\{T, F\}$ satisfying, for all variables $p_n$, all formulas $A$, $B$ and all $\ast$, $\overline{v}(\bot) = F$, $\overline{v}(p_n) = v(p_n)$, $\overline{v}(\neg A) = N(\overline{v}(A))$ and $\overline{v}((A \ast B)) = M_\ast(\overline{v}(A), \overline{v}(B))$.
2. (Conditions for satisfaction)
   - (i) $v \not\models \bot$ and $v \models \top$.
   - (ii) $v \models p_n$ exactly when $v(p_n) = T$.
   - (iii) $v \models \neg A$ exactly when $v \not\models A$. Hence exactly one of $v \models A$ and $v \models \neg A$ holds.
   - (iv) $v \models (A \land B)$ exactly when $v \models A$ and $v \models B$.
   - (v) $v \models (A \lor B)$ exactly when $v \models A$ or $v \models B$.
   - (vi) $v \models (A \to B)$ exactly when $v \not\models A$ or $v \models B$.
   - (vii) $v \models (A \leftrightarrow B)$ exactly when $\overline{v}(A) = \overline{v}(B)$.
3. (Satisfying sets) Every assignment satisfies $\emptyset$. $v \models \{A\}$ exactly when $v \models A$. If $\Gamma \subseteq \Delta$ and $v \models \Delta$, then $v \models \Gamma$. $v \models \Gamma \cup \Delta$ exactly when $v \models \Gamma$ and $v \models \Delta$.
4. (Changing values) If $S \subseteq \mathrm{PVar}$ and $g : S \to \{T, F\}$ is a function, then for every assignment $v$, $g \cup v|_{\mathrm{PVar} - S}$ is an assignment that agrees with $g$ on $S$ and with $v$ on $\mathrm{PVar} - S$. The function $\mathrm{PVar} \times \{F\}$, with value $F$ at every variable, is an assignment. Hence assignments exist, and for every $g : S \to \{T, F\}$ there is an assignment $v$ with $v|_S = g$.

The two tables above are the truth tables of $\lnot P$, $P \land Q$, $P \lor Q$ and of the conditional $P \Rightarrow Q$ with the truth values of $P$, $Q$ renamed $a$, $b$.
:::

## 직관

논리식은 기호열일 뿐이어서 그 자체로는 참도 거짓도 아닙니다. 명제 변수 하나하나에 참이나 거짓을 정해 주면, 연결사의 진리표를 따라 안쪽에서 바깥쪽으로 값을 계산할 수 있습니다. 진릿값 할당은 이 "정해 주기"이고, $\overline{v}$는 그 계산의 결과입니다.

비유하자면 할당은 회로의 스위치 상태이고 논리식은 회로도입니다. 회로도만 보고는 불이 켜지는지 알 수 없지만, 스위치마다 켜짐(T)과 꺼짐(F)을 정하면 불이 켜지는지가 정해집니다. 이 비유에서 스위치는 명제 변수 전체이고, 회로도에 그려지지 않은 스위치도 상태를 가집니다. 할당은 나오지 않는 명제 변수에도 값을 주는 함수이기 때문입니다.

[[proposition|명제]]의 진릿값은 문장 하나에 붙는 값이었습니다. 여기서는 같은 논리식이 할당에 따라 다른 진릿값을 가질 수 있습니다. 그래서 "$p_1$은 참이다"라는 말에는 뜻이 없고, "$v \models p_1$"처럼 할당을 함께 말해야 합니다.

## 성질의 증명

:::proof
**(1)** 표로 정한 $N$, $M_\ast$는 $\{T, F\}$에서, 또는 $\{T, F\} \times \{T, F\}$에서 $\{T, F\}$로의 함수이다. 표의 각 줄이 정의역의 원소 하나에 값 하나를 주고 정의역의 원소가 모두 한 번씩 나오기 때문이다. 그래서 [[recursion-on-propositional-formulas|명제 논리식 위의 재귀]]의 (3)의 가정이 성립하고, 그 (3)에 의해 네 등식을 만족하는 함수 $\mathrm{Frm} \to \{T, F\}$가 정확히 하나 있다. $\overline{v}$는 그것이다.

**(2)** (i) (1)에 의해 $\overline{v}(\bot) = F$이므로 $v \not\models \bot$이다. $\top$은 $\neg \bot$의 줄임말이므로([[propositional-formula|명제 논리식]]의 (5)) $\overline{v}(\top) = N(F) = T$이다. (ii) (1)에 의해 $\overline{v}(p_n) = v(p_n)$이다. (iii) (1)과 $N$의 표에 의해 $\overline{v}(\neg A) = T$인 것은 정확히 $\overline{v}(A) = F$일 때이다. $\overline{v}(A)$는 $T$와 $F$ 가운데 하나이고 $T \ne F$이므로 $v \models A$와 $v \not\models A$ 가운데 정확히 하나가 성립하고, 방금 본 것에 의해 $v \models \neg A$와 $v \models A$ 가운데 정확히 하나가 성립한다. (iv)–(vi) (1)에 의해 $\overline{v}((A \ast B)) = M_\ast(\overline{v}(A), \overline{v}(B))$이다. $M_\land$의 표에서 값이 $T$인 줄은 $a = b = T$인 줄 하나뿐이다. $M_\lor$의 표에서 값이 $F$인 줄은 $a = b = F$인 줄 하나뿐이므로 값이 $T$인 것은 정확히 $a = T$이거나 $b = T$일 때이다. $M_\to$의 표에서 값이 $F$인 줄은 $a = T$, $b = F$인 줄 하나뿐이므로 값이 $T$인 것은 정확히 $a = F$이거나 $b = T$일 때이다. (vii) $(A \leftrightarrow B)$는 $((A \to B) \land (B \to A))$의 줄임말이다. $a = \overline{v}(A)$, $b = \overline{v}(B)$라 하면 (1)에 의해 그 진릿값은 $M_\land(M_\to(a, b), M_\to(b, a))$이다. 네 경우를 계산하면 $(a, b) = (T, T)$에서 $M_\land(T, T) = T$, $(T, F)$에서 $M_\land(F, T) = F$, $(F, T)$에서 $M_\land(T, F) = F$, $(F, F)$에서 $M_\land(T, T) = T$이다. 그래서 값이 $T$인 것은 정확히 $a = b$일 때이다.

**(3)** $\emptyset$에는 원소가 없으므로 "$\emptyset$의 모든 원소 $A$에서 $v \models A$"는 참이다. $\{A\}$의 원소는 $A$ 하나뿐이므로 둘째 문장이 성립한다. $\Gamma \subseteq \Delta$이면 $\Gamma$의 원소는 모두 $\Delta$의 원소이므로 셋째 문장이 성립한다. [[set-operations|집합 연산]]에 의해 $\Gamma \cup \Delta$의 원소는 정확히 $\Gamma$의 원소이거나 $\Delta$의 원소인 것이므로 넷째 문장이 성립한다.

**(4)** $h = g \cup v|_{\mathrm{PVar} - S}$라 하자. $g \subseteq S \times \{T, F\}$이고 [[adding-or-removing-an-element|제한]]의 정의에 의해 $v|_{\mathrm{PVar} - S} \subseteq (\mathrm{PVar} - S) \times \{T, F\}$이므로 $h \subseteq \mathrm{PVar} \times \{T, F\}$이다. $p \in \mathrm{PVar}$를 잡자. $p \in S$이면 $(p, g(p)) \in h$이고, $h$의 원소 $(p, t)$는 $p \notin \mathrm{PVar} - S$이므로 $g$의 원소여서 $t = g(p)$이다. $p \notin S$이면 $(p, v(p)) \in h$이고, $h$의 원소 $(p, t)$는 $p \notin S$이므로 $v|_{\mathrm{PVar} - S}$의 원소여서 $t = v(p)$이다. 그래서 [[function]]의 정의에 의해 $h$는 $\mathrm{PVar}$에서 $\{T, F\}$로의 함수이고 값이 말한 대로이다. $\mathrm{PVar} \times \{F\}$는 [[cartesian-product|곱집합]]이고 각 $p$에 $(p, F)$ 하나만 품으므로 함수이다. 마지막 문장은 $v = \mathrm{PVar} \times \{F\}$로 첫 문장을 쓰면 $h|_S = g$이기 때문이다.
:::

## 예시와 반례

:::example[진릿값을 안쪽부터 계산하기]
$A = (p_1 \to (p_2 \lor \neg p_1))$이고 $v(p_1) = T$, $v(p_2) = F$라 합시다. (1)로 안쪽부터 계산하면
$$
\begin{gathered}
\overline{v}(\neg p_1) = N(T) = F, \\
\overline{v}\bigl((p_2 \lor \neg p_1)\bigr) = M_\lor(F, F) = F, \\
\overline{v}(A) = M_\to(T, F) = F
\end{gathered}
$$
이므로 $v \not\models A$입니다. (4)로 $p_1$에서 값만 $F$로 바꾼 할당 $v'$에서는 $\overline{v'}(\neg p_1) = T$, $\overline{v'}((p_2 \lor \neg p_1)) = M_\lor(F, T) = T$이고 $\overline{v'}(A) = M_\to(F, T) = T$이므로 $v' \models A$입니다. 같은 논리식이 할당에 따라 다른 진릿값을 갖습니다.
:::

:::example[거짓 상수만 있는 논리식]
어떤 할당 $v$에서든 $\overline{v}(\neg \bot) = N(F) = T$이고, $\overline{v}(p_3)$가 무엇이든 $\overline{v}((\bot \to p_3)) = M_\to(F, \overline{v}(p_3)) = T$입니다. $M_\to$의 표에서 $a = F$인 두 줄의 값이 모두 $T$이기 때문입니다.
:::

:::counterexample[집합을 만족하지 않는 것과 원소를 모두 만족하지 않는 것]
$\Gamma = \{p_1, p_2\}$이고 $v(p_1) = T$, $v(p_2) = F$이면 $v \not\models p_2$이므로 $v \not\models \Gamma$입니다. 그러나 $v \models p_1$입니다. $v \not\models \Gamma$는 "$\Gamma$의 원소 가운데 $v$가 만족하지 않는 것이 하나 있다"는 뜻이고, "$\Gamma$의 어느 원소도 만족하지 않는다"는 뜻이 아닙니다.
:::

## 확인 질문

:::check[$\overline{v}(A) \ne \overline{v}(\neg \neg A)$인 할당 $v$와 논리식 $A$가 있는가?]
없습니다. (1)에 의해 $\overline{v}(\neg \neg A) = N(N(\overline{v}(A)))$이고, $N$의 표에서 $N(N(T)) = N(F) = T$, $N(N(F)) = N(T) = F$이므로 늘 $\overline{v}(\neg \neg A) = \overline{v}(A)$입니다.
:::

:::check[할당 $v$가 $v \models \{A, B\}$이면 $v \models (A \land B)$인가?]
그렇습니다. $v \models \{A, B\}$는 $v \models A$이고 $v \models B$라는 뜻이므로 (2)의 (iv)에 의해 $v \models (A \land B)$입니다. 거꾸로 $v \models (A \land B)$이면 같은 (iv)에 의해 $v \models \{A, B\}$입니다.
:::
