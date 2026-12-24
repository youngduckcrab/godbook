---
title: 원소를 넣은 논리식
title_en: Formulas evaluated at tuples of elements
aliases: [n-논리식, 매개변수로 원소를 쓴 논리식, 변수 바꾸기, 유한 연언, 유한 선언, renaming of variables, finite conjunction, finite disjunction]
kind: definition
field: logic-foundations
msc: ["03C07"]
level: undergrad
summary: 자유변수가 처음 n 개의 변수 가운데 있는 논리식 A 와 정의역의 원소 n 개에 대해 "그 원소들을 넣은 A 가 구조에서 성립한다"를 정의하고, 연결사와 양화사, 닫기, 닫힌 항의 대입과 맞는다는 것을 증명한다. 묶인 변수와 부딪치지 않게 자유변수의 자리를 바꾸는 방법과 논리식의 유한 연언·선언도 정한다.
requires: [first-order-language, term-and-first-order-formula, recursion-on-terms-and-formulas, unique-readability-of-first-order-formulas, free-variables-and-sentences, substitution-of-closed-terms, structure-for-a-language, satisfaction-in-a-structure, satisfaction-depends-on-free-variables, substitution-lemma, reduct-and-expansion-of-structures, isomorphic-structures, sentences-about-size, string-of-symbols, number-of-functions, recursion-theorem, mathematical-induction, finite-set, function-composition]
sources:
  - ref: open-logic-project-text
    loc: "Expressing Relations in a Structure 절, Definition(v_1, …, v_n 만 자유롭게 나오는 논리식이 관계를 표현한다), content/first-order-logic/models-theories/expressing-relations.tex:14–67; Substitution 절, 자유로운 대입이 필요한 까닭, content/first-order-logic/syntax-and-semantics/substitution.tex:96–114"
    checked: original
    note: "출처의 정의(42–53행)는 v_1, …, v_n 만 자유롭게 나오는 논리식 A(v_1, …, v_n)이 관계 R ⊆ |M|^n 을 표현한다는 것을, s(v_i) = a_i 인 모든 할당 s 에서 R a_1 … a_n 인 것과 M, s ⊨ A 인 것이 같다는 조건으로 정한다. 이 항목의 𝔐 ⊨ A[a⃗]는 그 오른쪽 조건을 기호로 쓴 것이고, 관계 R 에 이름을 붙이지 않는다. 출처 30–33행은 a, b 가 언어의 기호가 아니라 정의역의 원소이므로 논리식 안에 그대로 쓸 수 없다고 적는다. 직관의 첫 문단이 같은 점을 말한다. 예시 '산술의 표준 모형에서 짝수'와 같은 종류의 예로 출처 55–67행이 산술의 표준 모형에서 ≤, 다음 수, < 를 표현하는 논리식을 든다. 반례 '자유변수의 이름만 바꾸면 만족이 달라지는 논리식'은 substitution.tex:100–114 와 같은 대상이다. 출처는 ∃y x < y 의 x 에 y 를 그대로 넣으면 ∃y y < y 가 되어 변수가 'captured' 된다고 적는다."
  - ref: zambella-creche-model-theory
    loc: "Preliminaries and notation 장, Formulas 절, 변수를 밝힌 논리식과 Definition of truth, Definition partitioned formula, preliminaries.tex:294–342; Yet more notation 절, 닫기와 유한 연언, preliminaries.tex:371–378"
    checked: original
    note: "출처는 'We write φ(x) to declare that the free variables in the formula φ are all among those of the tuple x'(297행)로 변수의 열을 밝히고, 원소 a 를 넣은 φ(a)를 원소의 이름을 더한 언어의 논리식으로 쓴다(306–332행). 334행은 'usually, we say formula when, strictly speaking, we mean pair that consists of a formula and a tuple of variables' 라고 적는다. 이 항목은 변수의 열을 늘 x_1, …, x_n 으로 두고, 원소를 언어에 더하지 않고 할당으로 정한다. 327행은 변수의 열이 비어 있는 경우를 따로 설명한다. 371행은 ∀xφ(x)와 ∃xφ(x)를 universal closure, existential closure 라 부르고, 373–375행은 유한 개의 논리식의 연언과 선언을 결합법칙을 들어 괄호 없이 쓴다. 이 항목은 두 가지를 재귀로 정한다."
  - ref: mathlib4-model-theory
    loc: "relabelAux, relabel, Syntax.lean:527–550; realize_relabel, Semantics.lean:386–391; realize_exClosure, Semantics.lean:943–947"
    checked: original
    note: "출처의 relabel 은 논리식의 자유변수를 함수 g 로 바꾸는 것이고 realize_relabel 은 바꾼 논리식의 만족이 g 와 합성한 할당에서의 만족과 같다는 것이다. 이 항목의 (6)과 같은 내용이다. 출처의 논리식은 묶인 변수를 자유변수와 다른 종류의 번호(Fin n)로 두므로 두 변수가 부딪치는 일이 없다. 이 항목의 변수는 한 종류뿐이어서, 양화사를 만날 때마다 묶는 변수를 x_{m+1} 로 다시 매기는 재귀로 정했다. realize_exClosure 는 존재 닫기가 참인 것이 만족시키는 값이 있다는 것임을 진술한다((4)의 (ii))."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
어휘, 항 기호, 변수 $x_n$, 매개 상수는 [[first-order-language|1차 언어]]의 것이고, $M$-항, $M$-논리식, $\mathrm{Frm}_M$, $\Sigma^*$, 화면 표기와 줄임말 $\top$은 [[term-and-first-order-formula|항과 1차 논리식]]의 것이다. $\operatorname{FV}$와 문장은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이고, $\operatorname{cq}$는 [[recursion-on-terms-and-formulas|항과 1차 논리식 위의 재귀]]의 것이며, 대입 $A(t/x)$는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 것이다. 구조, 정의역, 해석은 [[structure-for-a-language|L-구조]]의 것이고, 할당, $s[a/x]$, $\mathfrak{M} \models A[s]$는 [[satisfaction-in-a-structure|항의 값과 만족]]의 것이며, 닫힌 항의 값 $t^{\mathfrak{M}}$과 문장의 참은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. 기호열, $\langle \dots \rangle$, 빈 기호열 $\varepsilon$, 이어 붙이기 $\frown$는 [[string-of-symbols|기호열]]의 것이고, 집합 $D$의 원소의 길이 $n$인 열 전체의 집합 $D^{\{1, \dots, n\}}$은 [[number-of-functions|함수의 개수]]의 것이다. 아래에서 $M$은 어휘, $\mathfrak{M} = (D, I)$는 $M$-구조, $n$과 $m$은 $0$ 이상인 정수이고, $\ast$는 두 자리 연결사, $Q$는 $\forall$이나 $\exists$이다.

**$n$-논리식.** $M$-논리식 $A$가 $\operatorname{FV}(A) \subseteq \{x_1, \dots, x_n\}$을 만족할 때 $A$를 **$n$-논리식**이라 한다. $0$-논리식은 문장이다.

**원소를 넣은 논리식.** $\vec{a} = \langle a_1, \dots, a_n \rangle$이 $D$의 원소의 길이 $n$인 열이고 $A$가 $n$-논리식이라 하자. $1 \le i \le n$인 모든 $i$에서 $s(x_i) = a_i$인 어떤 할당 $s$에 대하여 $\mathfrak{M} \models A[s]$일 때
$$
\mathfrak{M} \models A[\vec{a}]
$$
로 쓰고, $\mathfrak{M}$에서 $\vec{a}$가 $A$를 **만족시킨다**고 한다. 그렇지 않으면 $\mathfrak{M} \not\models A[\vec{a}]$로 쓴다. $A[\vec{a}]$를 $A[a_1, \dots, a_n]$으로도 쓰고, 열 $\vec{a}$, $\vec{b}$와 원소 $b$에서 $A[\vec{a} \frown \vec{b}]$를 $A[\vec{a}, \vec{b}]$로, $A[\vec{a} \frown \langle b \rangle]$를 $A[\vec{a}, b]$로 쓴다. $a_1, \dots, a_n$ 가운데 같은 것이 있어도 된다. 원소 $a_i$는 기호가 아니고 $A$는 바뀌지 않는다. $a_i$를 $A$의 **매개변수로 쓴 원소**라 부르기도 하는데, 이것은 알파벳의 기호인 매개 상수 $\mathfrak{a}_n$과 다른 말이다.

**닫기.** $M$-논리식 $E$와 자연수 $n$에서 $P(1) = Q x_n E$, 자연수 $k$에서 $k < n$이면 $P(k + 1) = Q x_{n-k} P(k)$, $k \ge n$이면 $P(k+1) = P(k)$로 정하고([[recursion-theorem|재귀 정리]]) $P(n)$을 $Q x_1 \cdots Q x_n E$로 쓴다. $Q$가 $\exists$이면 이것은 [[sentences-about-size|크기를 말하는 문장]]의 $\exists x_1 \cdots \exists x_n E$이다. $n = 0$이면 $Q x_1 \cdots Q x_n E$는 $E$로 둔다.

**유한 연언과 선언.** 기호열에 대한 재귀(기호열의 (7))로, $M$-논리식의 유한 열에 $M$-논리식을 대응시키는 함수 $\bigwedge$, $\bigvee$를
$$
\begin{gathered}
\textstyle\bigwedge \varepsilon = \top, \qquad
\textstyle\bigvee \varepsilon = \bot, \\
\textstyle\bigwedge (w \frown \langle A \rangle) = \bigl(\bigwedge w \land A\bigr), \\
\textstyle\bigvee (w \frown \langle A \rangle) = \bigl(\bigvee w \lor A\bigr)
\end{gathered}
$$
로 정한다. $w = \langle A_1, \dots, A_k \rangle$일 때 $\bigwedge w$를 $\bigwedge_{i=1}^{k} A_i$로 쓰고 $A_1, \dots, A_k$의 **유한 연언**(finite conjunction)이라 하며, $\bigvee w$를 $\bigvee_{i=1}^{k} A_i$로 쓰고 **유한 선언**(finite disjunction)이라 한다.

**변수 바꾸기.** $\tau : \mathbb{N} \to \mathbb{N}$이 함수이고 $j, l \in \mathbb{N}$일 때, $j$에서 값이 $l$이고 $j$가 아닌 $i$에서 값이 $\tau(i)$인 함수를 $\tau[l/j]$로 쓴다. $M$-항 $t$에 나오는 변수를 $\langle x_i \rangle$마다 $\langle x_{\tau(i)} \rangle$로 바꾼 항 $t_\tau$를
$$
\begin{gathered}
\langle x_i \rangle_\tau = \langle x_{\tau(i)} \rangle, \\
(f t_1 \dots t_k)_\tau = f\, (t_1)_\tau \dots (t_k)_\tau
\end{gathered}
$$
로 정하고, $M$-논리식 $A$와 함수 $\tau$, 정수 $m \ge 0$에 대한 기호열 $A_{\tau, m}$을
$$
\begin{gathered}
\bot_{\tau, m} = \bot, \\
(R t_1 \dots t_k)_{\tau, m} = R\, (t_1)_\tau \dots (t_k)_\tau, \\
(t_1 \doteq t_2)_{\tau, m} = \bigl((t_1)_\tau \doteq (t_2)_\tau\bigr), \\
(\neg A)_{\tau, m} = \neg\, A_{\tau, m}, \\
(A \ast B)_{\tau, m} = (A_{\tau, m} \ast B_{\tau, m}), \\
(Q x_j A)_{\tau, m} = Q x_{m+1}\, A_{\tau[m+1/j],\, m+1}
\end{gathered}
$$
로 정한다. 마지막 줄에서 묶는 변수는 $x_{m+1}$로 바뀐다. $A$가 $n$-논리식이고 $\sigma : \{1, \dots, n\} \to \{1, \dots, m\}$이 함수일 때, $i \le n$이면 $\tau(i) = \sigma(i)$, $i > n$이면 $\tau(i) = 1$인 함수 $\tau$를 써서 $A_{\tau, m}$을 $A_\sigma$로 쓴다($\sigma$의 공역 $\{1, \dots, m\}$을 함께 밝힌다). 이 정의가 뜻이 있다는 것은 아래 증명에서 보인다.

다음이 성립한다. 아래에서 $\vec{a} = \langle a_1, \dots, a_n \rangle$은 $D$의 원소의 길이 $n$인 열이고, 따로 말하지 않으면 $A$, $B$는 $n$-논리식이다.

1. (할당과 무관) $1 \le i \le n$에서 $s(x_i) = a_i$인 할당 $s$가 있고, 그런 모든 $s$에서 $\mathfrak{M} \models A[\vec{a}]$인 것은 정확히 $\mathfrak{M} \models A[s]$일 때이다. 모든 $M$-논리식은 어떤 $n$에서 $n$-논리식이고, $s$가 할당이면 $\mathfrak{M} \models A[s]$인 것은 정확히 $\mathfrak{M} \models A[s(x_1), \dots, s(x_n)]$일 때이다.
2. (연결사와 양화사)
   - (i) $\mathfrak{M} \models (\neg A)[\vec{a}]$인 것은 정확히 $\mathfrak{M} \not\models A[\vec{a}]$일 때이다. $\mathfrak{M} \models (A \land B)[\vec{a}]$인 것은 정확히 둘이 모두 $\vec{a}$에서 성립할 때이고, $\mathfrak{M} \models (A \lor B)[\vec{a}]$인 것은 정확히 적어도 하나가 성립할 때이며, $\mathfrak{M} \models (A \to B)[\vec{a}]$인 것은 정확히 $\mathfrak{M} \not\models A[\vec{a}]$이거나 $\mathfrak{M} \models B[\vec{a}]$일 때이다.
   - (ii) $E$가 $(n+1)$-논리식이면 $Q x_{n+1} E$는 $n$-논리식이다. $\mathfrak{M} \models (\exists x_{n+1} E)[\vec{a}]$인 것은 정확히 어떤 $b \in D$에서 $\mathfrak{M} \models E[\vec{a}, b]$일 때이고, $\mathfrak{M} \models (\forall x_{n+1} E)[\vec{a}]$인 것은 정확히 모든 $b \in D$에서 $\mathfrak{M} \models E[\vec{a}, b]$일 때이다.
3. (쓰지 않는 변수) $n \le m$이면 $A$는 $m$-논리식이고, $D$의 원소의 길이 $m - n$인 모든 열 $\vec{b}$에서 $\mathfrak{M} \models A[\vec{a}, \vec{b}]$인 것은 정확히 $\mathfrak{M} \models A[\vec{a}]$일 때이다.
4. (문장과 닫기)
   - (i) $A$가 문장이면 $\mathfrak{M} \models A[\varepsilon]$인 것은 정확히 $\mathfrak{M} \models A$일 때이다.
   - (ii) $\exists x_1 \cdots \exists x_n A$와 $\forall x_1 \cdots \forall x_n A$는 $M$-문장이다. 앞의 것이 $\mathfrak{M}$에서 참인 것은 정확히 $D$의 원소의 길이 $n$인 어떤 열 $\vec{a}$에서 $\mathfrak{M} \models A[\vec{a}]$일 때이고, 뒤의 것이 참인 것은 정확히 그런 모든 $\vec{a}$에서 $\mathfrak{M} \models A[\vec{a}]$일 때이다.
5. (이름을 넣기)
   - (i) $t_1, \dots, t_n$이 닫힌 $M$-항이면 $A(t_1/x_1) \cdots (t_n/x_n)$은 $M$-문장이고, 이것이 $\mathfrak{M}$에서 참인 것은 정확히 $\mathfrak{M} \models A[t_1^{\mathfrak{M}}, \dots, t_n^{\mathfrak{M}}]$일 때이다.
   - (ii) $c_1, \dots, c_n$이 $M$의 서로 다른 $0$자리 항 기호이고 어느 것도 $A$에 나오지 않으며 $\mathfrak{M}' = \mathfrak{M}[a_1/c_1] \cdots [a_n/c_n]$([[reduct-and-expansion-of-structures|구조의 축소와 확장]])이면, $\mathfrak{M}' \models A(c_1/x_1) \cdots (c_n/x_n)$인 것은 정확히 $\mathfrak{M} \models A[\vec{a}]$일 때이다.
6. (자리 바꾸기)
   - (i) $A$가 $M$-논리식, $\tau : \mathbb{N} \to \mathbb{N}$이 함수이고 $x_i \in \operatorname{FV}(A)$인 모든 $i$에서 $\tau(i) \le m$이라 하자. 그러면 $\operatorname{FV}(A_{\tau, m}) = \{x_{\tau(i)} : x_i \in \operatorname{FV}(A)\}$이고, 할당 $s$, $s'$이 $x_i \in \operatorname{FV}(A)$인 모든 $i$에서 $s'(x_{\tau(i)}) = s(x_i)$이면 $\mathfrak{M} \models A_{\tau, m}[s']$인 것은 정확히 $\mathfrak{M} \models A[s]$일 때이다.
   - (ii) $A$가 $n$-논리식이고 $\sigma : \{1, \dots, n\} \to \{1, \dots, m\}$이 함수이면 $A_\sigma$는 $m$-논리식이고, $D$의 원소의 길이 $m$인 모든 열 $\vec{b}$에서 $\mathfrak{M} \models A_\sigma[\vec{b}]$인 것은 정확히 $\mathfrak{M} \models A[b_{\sigma(1)}, \dots, b_{\sigma(n)}]$일 때이다.
   - (iii) 모든 $M$-논리식 $A$와 $\tau$, $m$에서 $A_{\tau, m}$은 $M$-논리식이고, $\operatorname{cq}(A_{\tau, m}) = \operatorname{cq}(A)$이며, $A_{\tau, m}$에 나오는 $M$의 기호와 논리 기호는 $A$에 나오는 것과 같다. 특히 $A$가 원자 논리식이면 $A_{\tau, m}$도 원자 논리식이고, $A$에 $\forall$, $\exists$가 나오지 않으면 $A_{\tau, m}$에도 나오지 않는다.
7. (양화하는 변수 맞추기) $B$가 $M$-논리식, $j \in \mathbb{N}$이고 $Q x_j B$가 $n$-논리식이라 하자. $n \ge j$이면 $N = n$, $n < j$이면 $N = j$로 두고, $i \le n$이고 $i \ne j$이면 $\sigma(i) = i$, 그 밖이면 $\sigma(i) = n + 1$인 함수 $\sigma : \{1, \dots, N\} \to \{1, \dots, n+1\}$을 잡자. 그러면 $B$는 $N$-논리식이고 $B' = B_\sigma$는 $\operatorname{cq}(B') = \operatorname{cq}(B)$인 $(n+1)$-논리식이며, 모든 $M$-구조와 그 정의역의 원소의 길이 $n$인 모든 열 $\vec{a}$에서 $\mathfrak{M} \models (Q x_j B)[\vec{a}]$인 것은 정확히 $\mathfrak{M} \models (Q x_{n+1} B')[\vec{a}]$일 때이다.
8. (유한 연언과 선언의 만족) $A_1, \dots, A_k$가 $n$-논리식이면($k \ge 0$) $\bigwedge_{i=1}^{k} A_i$와 $\bigvee_{i=1}^{k} A_i$는 $n$-논리식이고, $\mathfrak{M} \models (\bigwedge_{i=1}^{k} A_i)[\vec{a}]$인 것은 정확히 $1 \le i \le k$인 모든 $i$에서 $\mathfrak{M} \models A_i[\vec{a}]$일 때이며, $\mathfrak{M} \models (\bigvee_{i=1}^{k} A_i)[\vec{a}]$인 것은 정확히 그런 어떤 $i$에서 $\mathfrak{M} \models A_i[\vec{a}]$일 때이다.
9. (축소와 동형)
   - (i) $M \subseteq M'$이고 $\mathfrak{M}'$이 $\mathfrak{M}'|_M = \mathfrak{M}$인 $M'$-구조이면, $\mathfrak{M} \models A[\vec{a}]$인 것은 정확히 $\mathfrak{M}' \models A[\vec{a}]$일 때이다.
   - (ii) $h$가 $\mathfrak{M}$에서 $M$-구조 $\mathfrak{M}'$으로의 [[isomorphic-structures|동형사상]]이면, $\mathfrak{M} \models A[a_1, \dots, a_n]$인 것은 정확히 $\mathfrak{M}' \models A[h(a_1), \dots, h(a_n)]$일 때이다.
:::

:::english
Let $M$ be a vocabulary, $\mathfrak{M} = (D, I)$ an $M$-structure, and $n, m \ge 0$ integers; $\ast$ is a binary connective and $Q$ is $\forall$ or $\exists$.

**$n$-formulas.** An $M$-formula $A$ with $\operatorname{FV}(A) \subseteq \{x_1, \dots, x_n\}$ is called an **$n$-formula**. A $0$-formula is a sentence.

**Formulas evaluated at elements.** Let $\vec{a} = \langle a_1, \dots, a_n \rangle$ be a sequence of elements of $D$ of length $n$ and $A$ an $n$-formula. If $\mathfrak{M} \models A[s]$ for some assignment $s$ with $s(x_i) = a_i$ for all $1 \le i \le n$, we write $\mathfrak{M} \models A[\vec{a}]$ and say that $\vec{a}$ **satisfies** $A$ in $\mathfrak{M}$; otherwise $\mathfrak{M} \not\models A[\vec{a}]$. We also write $A[a_1, \dots, a_n]$, and $A[\vec{a}, \vec{b}]$, $A[\vec{a}, b]$ for $A[\vec{a} \frown \vec{b}]$, $A[\vec{a} \frown \langle b \rangle]$. Repetitions among the $a_i$ are allowed. The $a_i$ are not symbols and $A$ is not changed. The $a_i$ are sometimes called **elements used as parameters**; this is different from the symbols $\mathfrak{a}_n$ of the alphabet.

**Closures.** For an $M$-formula $E$ and a natural number $n$ put $P(1) = Q x_n E$, $P(k+1) = Q x_{n-k} P(k)$ if $k < n$, and $P(k+1) = P(k)$ if $k \ge n$; write $Q x_1 \cdots Q x_n E$ for $P(n)$. For $Q = \exists$ this agrees with the earlier definition. For $n = 0$, $Q x_1 \cdots Q x_n E$ is $E$.

**Finite conjunctions and disjunctions.** By recursion on strings of formulas, $\bigwedge \varepsilon = \top$, $\bigwedge (w \frown \langle A \rangle) = (\bigwedge w \land A)$, $\bigvee \varepsilon = \bot$, $\bigvee (w \frown \langle A \rangle) = (\bigvee w \lor A)$. We write $\bigwedge_{i=1}^{k} A_i$ and $\bigvee_{i=1}^{k} A_i$ for the values at $\langle A_1, \dots, A_k \rangle$.

**Renaming variables.** For $\tau : \mathbb{N} \to \mathbb{N}$ let $\tau[l/j]$ be the function with value $l$ at $j$ and $\tau(i)$ at $i \ne j$. For a term $t$, $t_\tau$ is obtained by $\langle x_i \rangle_\tau = \langle x_{\tau(i)} \rangle$ and $(f t_1 \dots t_k)_\tau = f (t_1)_\tau \dots (t_k)_\tau$. For a formula, $A_{\tau, m}$ is defined by renaming every term of an atomic formula, by $(\neg A)_{\tau, m} = \neg A_{\tau, m}$ and $(A \ast B)_{\tau, m} = (A_{\tau, m} \ast B_{\tau, m})$, and by $(Q x_j A)_{\tau, m} = Q x_{m+1} A_{\tau[m+1/j], m+1}$. If $A$ is an $n$-formula and $\sigma : \{1, \dots, n\} \to \{1, \dots, m\}$, then $A_\sigma$ is $A_{\tau, m}$ with $\tau(i) = \sigma(i)$ for $i \le n$ and $\tau(i) = 1$ for $i > n$.

The following hold; $\vec{a} = \langle a_1, \dots, a_n \rangle$ is a sequence in $D$ and, unless otherwise stated, $A$, $B$ are $n$-formulas.

1. (Independence of the assignment) There is an assignment $s$ with $s(x_i) = a_i$ for $1 \le i \le n$, and for every such $s$, $\mathfrak{M} \models A[\vec{a}]$ if and only if $\mathfrak{M} \models A[s]$. Every $M$-formula is an $n$-formula for some $n$, and for an assignment $s$, $\mathfrak{M} \models A[s]$ if and only if $\mathfrak{M} \models A[s(x_1), \dots, s(x_n)]$.
2. (Connectives and quantifiers)
   - (i) $\mathfrak{M} \models (\neg A)[\vec{a}]$ if and only if $\mathfrak{M} \not\models A[\vec{a}]$; $\mathfrak{M} \models (A \land B)[\vec{a}]$ if and only if both hold at $\vec{a}$; $\mathfrak{M} \models (A \lor B)[\vec{a}]$ if and only if at least one holds; $\mathfrak{M} \models (A \to B)[\vec{a}]$ if and only if $\mathfrak{M} \not\models A[\vec{a}]$ or $\mathfrak{M} \models B[\vec{a}]$.
   - (ii) If $E$ is an $(n+1)$-formula, then $Q x_{n+1} E$ is an $n$-formula; $\mathfrak{M} \models (\exists x_{n+1} E)[\vec{a}]$ if and only if $\mathfrak{M} \models E[\vec{a}, b]$ for some $b \in D$, and $\mathfrak{M} \models (\forall x_{n+1} E)[\vec{a}]$ if and only if $\mathfrak{M} \models E[\vec{a}, b]$ for every $b \in D$.
3. (Unused variables) If $n \le m$, then $A$ is an $m$-formula, and for every sequence $\vec{b}$ in $D$ of length $m - n$, $\mathfrak{M} \models A[\vec{a}, \vec{b}]$ if and only if $\mathfrak{M} \models A[\vec{a}]$.
4. (Sentences and closures)
   - (i) If $A$ is a sentence, $\mathfrak{M} \models A[\varepsilon]$ if and only if $\mathfrak{M} \models A$.
   - (ii) $\exists x_1 \cdots \exists x_n A$ and $\forall x_1 \cdots \forall x_n A$ are $M$-sentences. The former is true in $\mathfrak{M}$ if and only if $\mathfrak{M} \models A[\vec{a}]$ for some sequence $\vec{a}$ in $D$ of length $n$, the latter if and only if this holds for all such $\vec{a}$.
5. (Putting in names)
   - (i) If $t_1, \dots, t_n$ are closed $M$-terms, then $A(t_1/x_1) \cdots (t_n/x_n)$ is an $M$-sentence, true in $\mathfrak{M}$ if and only if $\mathfrak{M} \models A[t_1^{\mathfrak{M}}, \dots, t_n^{\mathfrak{M}}]$.
   - (ii) If $c_1, \dots, c_n$ are distinct $0$-ary term symbols of $M$ none of which occurs in $A$, and $\mathfrak{M}' = \mathfrak{M}[a_1/c_1] \cdots [a_n/c_n]$, then $\mathfrak{M}' \models A(c_1/x_1) \cdots (c_n/x_n)$ if and only if $\mathfrak{M} \models A[\vec{a}]$.
6. (Changing places)
   - (i) Let $A$ be an $M$-formula and $\tau : \mathbb{N} \to \mathbb{N}$ with $\tau(i) \le m$ whenever $x_i \in \operatorname{FV}(A)$. Then $\operatorname{FV}(A_{\tau, m}) = \{x_{\tau(i)} : x_i \in \operatorname{FV}(A)\}$, and if $s'(x_{\tau(i)}) = s(x_i)$ whenever $x_i \in \operatorname{FV}(A)$, then $\mathfrak{M} \models A_{\tau, m}[s']$ if and only if $\mathfrak{M} \models A[s]$.
   - (ii) If $A$ is an $n$-formula and $\sigma : \{1, \dots, n\} \to \{1, \dots, m\}$, then $A_\sigma$ is an $m$-formula, and for every sequence $\vec{b}$ in $D$ of length $m$, $\mathfrak{M} \models A_\sigma[\vec{b}]$ if and only if $\mathfrak{M} \models A[b_{\sigma(1)}, \dots, b_{\sigma(n)}]$.
   - (iii) For all $A$, $\tau$, $m$, $A_{\tau, m}$ is an $M$-formula, $\operatorname{cq}(A_{\tau, m}) = \operatorname{cq}(A)$, and the symbols of $M$ and the logical symbols occurring in $A_{\tau, m}$ are those occurring in $A$. In particular $A_{\tau, m}$ is atomic if $A$ is, and contains no $\forall$, $\exists$ if $A$ contains none.
7. (Adjusting the quantified variable) Let $B$ be an $M$-formula and $j \in \mathbb{N}$ such that $Q x_j B$ is an $n$-formula. Put $N = n$ if $n \ge j$ and $N = j$ if $n < j$, and let $\sigma : \{1, \dots, N\} \to \{1, \dots, n+1\}$ be given by $\sigma(i) = i$ if $i \le n$ and $i \ne j$, and $\sigma(i) = n+1$ otherwise. Then $B$ is an $N$-formula, $B' = B_\sigma$ is an $(n+1)$-formula with $\operatorname{cq}(B') = \operatorname{cq}(B)$, and for every $M$-structure and every sequence $\vec{a}$ of length $n$ in its domain, $\mathfrak{M} \models (Q x_j B)[\vec{a}]$ if and only if $\mathfrak{M} \models (Q x_{n+1} B')[\vec{a}]$.
8. (Finite conjunctions and disjunctions) If $A_1, \dots, A_k$ are $n$-formulas ($k \ge 0$), then so are $\bigwedge_{i=1}^{k} A_i$ and $\bigvee_{i=1}^{k} A_i$; the former holds at $\vec{a}$ if and only if every $A_i$ does, the latter if and only if some $A_i$ does.
9. (Reducts and isomorphisms)
   - (i) If $M \subseteq M'$ and $\mathfrak{M}'$ is an $M'$-structure with $\mathfrak{M}'|_M = \mathfrak{M}$, then $\mathfrak{M} \models A[\vec{a}]$ if and only if $\mathfrak{M}' \models A[\vec{a}]$.
   - (ii) If $h$ is an isomorphism from $\mathfrak{M}$ to an $M$-structure $\mathfrak{M}'$, then $\mathfrak{M} \models A[a_1, \dots, a_n]$ if and only if $\mathfrak{M}' \models A[h(a_1), \dots, h(a_n)]$.
:::

## 직관

논리식 $x_1 \mathrel{\dot{<}} x_2$는 그 자체로 참도 거짓도 아닙니다. $x_1$, $x_2$가 무엇을 가리키는지 정해야 합니다. 할당은 변수 전체에 값을 주지만, 실제로 쓰이는 것은 자유롭게 나오는 변수의 값뿐입니다. 그래서 $n$개의 원소만 적은 $A[a_1, \dots, a_n]$으로 충분합니다. 원소 $a_i$는 언어의 기호가 아니므로 논리식 안에 글자로 들어가는 것이 아니라, $x_i$의 값으로 쓰일 뿐입니다.

(6)은 "변수의 이름만 바꾼 것"을 정확히 말합니다. 조심할 점은 묶인 변수입니다. $\exists x_2\, x_1 \mathrel{\dot{<}} x_2$에서 $x_1$을 $x_2$로 바꾸기만 하면 $\exists x_2\, x_2 \mathrel{\dot{<}} x_2$가 되어 뜻이 달라집니다. 그래서 양화사를 만날 때마다 묶는 변수를 아직 자유변수의 자리로 쓰지 않는 번호 $m + 1$로 옮기고, 그 안에서는 $m + 1$까지를 쓴 것으로 칩니다. 자유변수는 모두 번호가 $m$ 이하인 자리로 가므로 부딪치지 않습니다.

(5)는 두 가지 방법이 같다는 것입니다. 하나는 원소를 값으로 넣는 것이고, 다른 하나는 새 상수 기호로 그 원소에 이름을 붙인 뒤 이름을 대입하는 것입니다.

## 성질의 증명

:::proof
**정의가 뜻이 있다.** 닫기는 $\mathrm{Frm}_M$ 위에서 [[recursion-theorem|재귀 정리]]를 쓴 것이다. 항의 $t_\tau$는 [[recursion-on-terms-and-formulas|항과 1차 논리식 위의 재귀]]의 (2)를 $Y = \Sigma^*$, $v(x_i) = \langle x_{\tau(i)} \rangle$와 $H_f(\langle w_1, \dots, w_k \rangle) = \langle f \rangle \frown w_1 \frown \cdots \frown w_k$에 쓴 것이다. 논리식에는 같은 항목의 (4)를 쓴다. 함수 $\mathbb{N} \to \mathbb{N}$ 전체의 집합을 $T$, $0$ 이상인 정수 전체의 집합을 $\mathbb{Z}_{\ge 0}$으로 쓰고, $Y$를 $T \times \mathbb{Z}_{\ge 0}$에서 $\Sigma^*$로의 함수 전체의 집합으로 둔다. 원자 $M$-논리식 $A_0$에서 $h(A_0) \in Y$를 진술의 첫 세 줄의 식으로 정하고([[unique-readability-of-first-order-formulas|1차 논리식의 유일한 읽기]]의 (6)의 (ii)에 의해 $R$과 $t_1, \dots, t_k$, 또는 $t_1$, $t_2$가 하나로 정해진다), $\varphi, \psi \in Y$에서
$$
\begin{gathered}
N(\varphi)(\tau, m) = \langle \neg \rangle \frown \varphi(\tau, m), \\
J_\ast(\varphi, \psi)(\tau, m) \\
= \langle \ast \rangle \frown \varphi(\tau, m) \frown \psi(\tau, m), \\
U_Q(x_j, \varphi)(\tau, m) \\
= \langle Q, x_{m+1} \rangle \\
\frown\ \varphi(\tau[m+1/j], m+1)
\end{gathered}
$$
로 둔다. 이렇게 얻은 함수의 $A$에서의 값인 $Y$의 원소를 $(\tau, m)$에서 계산한 것이 $A_{\tau, m}$이고, 진술의 등식들이 성립한다.

**(1)** $n = 0$이면 [[satisfaction-in-a-structure|항의 값과 만족]]의 (4)에 의해 할당이 있고 조건은 비어 있다. $n \ge 1$이면 $i \le n$에서 $s(x_i) = a_i$, $i > n$에서 $s(x_i) = a_1$로 정한 할당이 조건을 만족한다. $s$, $s'$이 모두 그런 할당이면 둘은 $\{x_1, \dots, x_n\}$에서 같고, 따라서 $\operatorname{FV}(A)$에서 같다. [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (2)에 의해 $\mathfrak{M} \models A[s]$인 것은 정확히 $\mathfrak{M} \models A[s']$일 때이다. 그래서 그런 어떤 할당이 $A$를 만족시키는 것은 정확히 그런 모든 할당이 만족시킬 때이다.

$M$-논리식 $A$에서 $\operatorname{FV}(A)$는 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (3)에 의해 $A$에 나오는 변수의 집합의 부분집합이고, [[recursion-on-terms-and-formulas|항과 1차 논리식 위의 재귀]]의 (7)에 의해 어떤 자연수 $N$보다 번호가 작지 않은 변수는 $A$에 나오지 않는다. 그래서 $A$는 $N$-논리식이다. 마지막 문장은 앞의 것을 $a_i = s(x_i)$에 쓴 것이다.

**(2)** (i)은 (1)의 할당 $s$ 하나를 잡아 항의 값과 만족의 (2)의 (iii)과 (iv)를 쓴 것이다. $\neg A$, $(A \ast B)$가 $n$-논리식이라는 것은 $\operatorname{FV}$의 정의에서 나온다.

(ii) $\operatorname{FV}(Q x_{n+1} E) = \operatorname{FV}(E) - \{x_{n+1}\} \subseteq \{x_1, \dots, x_n\}$이다. $1 \le i \le n$에서 $s(x_i) = a_i$인 할당 $s$를 잡자. $b \in D$이면 $s[b/x_{n+1}]$은 $1 \le i \le n$에서 값이 $a_i$이고 $x_{n+1}$에서 값이 $b$이므로, (1)에 의해 $\mathfrak{M} \models E[s[b/x_{n+1}]]$인 것은 정확히 $\mathfrak{M} \models E[\vec{a}, b]$일 때이다. 항의 값과 만족의 (2)의 (v)와 (1)에서 두 주장이 나온다.

**(3)** $\operatorname{FV}(A) \subseteq \{x_1, \dots, x_n\} \subseteq \{x_1, \dots, x_m\}$이다. $\vec{a} \frown \vec{b}$의 항을 $x_1, \dots, x_m$에서 값으로 갖는 할당 $s$는 $1 \le i \le n$에서 $s(x_i) = a_i$이므로, (1)을 두 번 쓰면 두 조건은 모두 $\mathfrak{M} \models A[s]$와 같다.

**(4)** (i) $A$가 문장이면 $\mathfrak{M} \models A[\varepsilon]$은 어떤 할당이 $A$를 만족시킨다는 것이고, 만족은 자유변수의 값으로 정해진다의 (3)에 의해 $\mathfrak{M} \models A$와 같다.

(ii) $n = 0$이면 (i)이다. $n \ge 1$이라 하고 닫기의 정의의 $P$를 쓴다. $1 \le k \le n$인 정수 $k$에 대하여
$$
\begin{gathered}
\operatorname{FV}(P(k)) \\
= \operatorname{FV}(A) - \{x_{n-k+1}, \dots, x_n\}
\end{gathered}
$$
이라는 것과, 모든 할당 $s$에서 $\mathfrak{M} \models P(k)[s]$인 것이 정확히 "$x_{n-k+1}, \dots, x_n$이 아닌 변수에서 $s$와 같은 어떤 할당 $s'$에서"($Q$가 $\forall$이면 "그런 모든 $s'$에서") $\mathfrak{M} \models A[s']$일 때라는 것을 $k$에 대한 귀납으로 보인다. $k = 1$이면 $x_n$이 아닌 변수에서 $s$와 같은 할당은 정확히 $s[d/x_n]$ ($d \in D$)이므로 $\operatorname{FV}$의 정의와 항의 값과 만족의 (2)의 (v)이다. $k < n$이고 $k$에서 성립하면 $P(k + 1) = Q x_{n-k} P(k)$이고, $\operatorname{FV}(P(k+1)) = \operatorname{FV}(P(k)) - \{x_{n-k}\}$이다. $x_{n-k}, \dots, x_n$이 아닌 변수에서 $s$와 같은 할당 $s'$은, $d = s'(x_{n-k})$로 두면 $x_{n-k+1}, \dots, x_n$이 아닌 변수에서 $s[d/x_{n-k}]$와 같고, 거꾸로 어떤 $d$에서 $s[d/x_{n-k}]$와 그렇게 같은 할당은 $x_{n-k}, \dots, x_n$이 아닌 변수에서 $s$와 같다. 그래서 항의 값과 만족의 (2)의 (v)와 귀납 가정에서 $k + 1$일 때가 나온다.

$k = n$으로 두면 $\operatorname{FV}(P(n)) = \emptyset$이므로 $P(n)$은 $M$-문장이다. 할당 $s$를 하나 잡자. $D$의 원소의 길이 $n$인 열 $\vec{a}$마다, $1 \le i \le n$에서 $x_i$의 값이 $a_i$이고 나머지 변수에서 $s$와 같은 할당이 하나씩 있고, $x_1, \dots, x_n$이 아닌 변수에서 $s$와 같은 할당은 모두 이런 꼴이다. (1)과 만족은 자유변수의 값으로 정해진다의 (3)에서 주장이 나온다.

**(5)** (i) $0 \le k \le n$인 정수 $k$에서 $A_k = A(t_1/x_1) \cdots (t_k/x_k)$로 쓴다($A_0 = A$). [[substitution-of-closed-terms|닫힌 항의 대입]]의 (2)와 (3)에 의해 $A_k$는 $M$-논리식이고 $\operatorname{FV}(A_{k+1}) = \operatorname{FV}(A_k) - \{x_{k+1}\}$이므로 $A_n$은 문장이다. $1 \le i \le n$에서 $s(x_i) = t_i^{\mathfrak{M}}$인 할당 $s$를 잡자. $s[t_{k+1}^{\mathfrak{M}}/x_{k+1}] = s$이므로([[satisfaction-in-a-structure|항의 값과 만족]]의 (3)의 (i)) [[substitution-lemma|대입 보조정리]]의 (2)에 의해 $\mathfrak{M} \models A_{k+1}[s]$인 것은 정확히 $\mathfrak{M} \models A_k[s]$일 때이다. $k = 0, \dots, n - 1$에 차례로 쓰면 $\mathfrak{M} \models A_n[s]$인 것은 정확히 $\mathfrak{M} \models A[s]$일 때이다. 앞은 $A_n$이 문장이므로 $\mathfrak{M} \models A_n$과 같고, 뒤는 (1)에 의해 $\mathfrak{M} \models A[t_1^{\mathfrak{M}}, \dots, t_n^{\mathfrak{M}}]$과 같다.

(ii) $c_1, \dots, c_n$이 서로 다르므로 [[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 (5)의 (i)에 의해 $c_i^{\mathfrak{M}'} = a_i$이다($c_i$의 해석을 $a_i$로 바꾼 뒤의 단계들은 $c_i$의 해석을 바꾸지 않는다). (i)을 $\mathfrak{M}'$과 $t_i = \langle c_i \rangle$에 쓰면 $\mathfrak{M}' \models A(c_1/x_1) \cdots (c_n/x_n)$인 것은 정확히 $\mathfrak{M}' \models A[\vec{a}]$일 때이다. $c_1, \dots, c_n$은 $A$에 나오지 않으므로 같은 항목의 (5)의 (ii)를 $n$번 쓰면 이것은 $\mathfrak{M} \models A[\vec{a}]$와 같다.

**(6)** 항부터 본다. $t$가 $M$-항이면 $t_\tau$는 $M$-항이고, 나오는 $M$의 기호가 $t$와 같으며, $\operatorname{FV}(t_\tau) = \{x_{\tau(i)} : x_i \in \operatorname{FV}(t)\}$이고, $x_i \in \operatorname{FV}(t)$인 모든 $i$에서 $s'(x_{\tau(i)}) = s(x_i)$이면 $(t_\tau)^{\mathfrak{M}}[s'] = t^{\mathfrak{M}}[s]$이다. 이것을 항에 대한 귀납([[term-and-first-order-formula|항과 1차 논리식]]의 (2))으로 보인다. $t = \langle x_i \rangle$이면 $t_\tau = \langle x_{\tau(i)} \rangle$이고 두 값은 $s'(x_{\tau(i)})$와 $s(x_i)$이다. $t = f t_1 \dots t_k$이면 $t_\tau = f (t_1)_\tau \dots (t_k)_\tau$이고, $\operatorname{FV}$는 자유롭게 나오는 변수와 문장의 (2)에 의해 성분의 합집합이며, 귀납 가정에 의해 성분의 값이 같으므로 항의 값과 만족의 (1)에 의해 값이 같다.

(iii) 논리식에 대한 귀납으로, 모든 $\tau$와 $m$에서 성립한다는 것을 한꺼번에 보인다. 원자 논리식에서는 항에 대한 앞의 결과에서 나오고, $\operatorname{cq}$는 둘 다 $0$이다. $\neg$, $\ast$, $Q x_j$에서는 $A_{\tau, m}$의 정의의 등식과 $\operatorname{cq}$의 정의의 등식([[recursion-on-terms-and-formulas|항과 1차 논리식 위의 재귀]]의 (5))과 귀납 가정에서 나온다. $Q x_j B$에서는 귀납 가정을 $\tau[m+1/j]$, $m+1$에 쓴다.

(i) $A$에 대한 귀납으로, 조건을 만족하는 모든 $\tau$, $m$, $s$, $s'$에서 성립한다는 것을 한꺼번에 보인다. 원자 논리식에서는 $\operatorname{FV}(A)$가 $A$ 안의 항들의 $\operatorname{FV}$의 합집합이므로 항에 대한 앞의 결과와 항의 값과 만족의 (2)의 (i), (ii)에서 나온다. $\neg A$와 $(A \ast B)$에서는 $\operatorname{FV}(A)$와 $\operatorname{FV}(B)$가 전체의 $\operatorname{FV}$의 부분집합이므로 귀납 가정을 같은 $\tau$, $m$, $s$, $s'$에 쓸 수 있고, 항의 값과 만족의 (2)의 (iii), (iv)를 쓴다.

$A = Q x_j B$라 하자. $\rho = \tau[m+1/j]$로 두면 $A_{\tau, m} = Q x_{m+1} B_{\rho, m+1}$이다. $x_i \in \operatorname{FV}(B)$라 하자. $i = j$이면 $\rho(i) = m + 1$이고, $i \ne j$이면 $x_i \in \operatorname{FV}(B) - \{x_j\} = \operatorname{FV}(A)$이므로 $\rho(i) = \tau(i) \le m$이다. 어느 경우에나 $\rho(i) \le m + 1$이므로 귀납 가정을 $\rho$, $m + 1$에 쓸 수 있다. 따라서 $\operatorname{FV}(B_{\rho, m+1}) = \{x_{\rho(i)} : x_i \in \operatorname{FV}(B)\}$이다. 여기서 $x_{m+1}$을 빼면, $i = j$에서 온 것은 빠지고 $i \ne j$에서 온 것은 번호가 $m$ 이하라서 남으므로, $\operatorname{FV}(A_{\tau, m}) = \{x_{\tau(i)} : x_i \in \operatorname{FV}(A)\}$이다.

$s$, $s'$이 조건을 만족한다고 하고 $d \in D$를 잡자. $s_1 = s[d/x_j]$, $s_1' = s'[d/x_{m+1}]$로 둔다. $x_i \in \operatorname{FV}(B)$라 하자. $i = j$이면 $s_1'(x_{\rho(j)}) = s_1'(x_{m+1}) = d = s_1(x_j)$이다. $i \ne j$이면 $\rho(i) = \tau(i) \le m$이므로 $x_{\rho(i)} \ne x_{m+1}$이고 $s_1'(x_{\rho(i)}) = s'(x_{\tau(i)}) = s(x_i) = s_1(x_i)$이다. 그래서 귀납 가정에 의해 $\mathfrak{M} \models B_{\rho, m+1}[s_1']$인 것은 정확히 $\mathfrak{M} \models B[s_1]$일 때이다. 이것이 모든 $d \in D$에서 성립하므로 항의 값과 만족의 (2)의 (v)에 의해 $\mathfrak{M} \models A_{\tau, m}[s']$인 것은 정확히 $\mathfrak{M} \models A[s]$일 때이다.

(ii) $A_\sigma = A_{\tau, m}$이고 $x_i \in \operatorname{FV}(A)$이면 $i \le n$이므로 $\tau(i) = \sigma(i) \le m$이다. (i)에 의해 $\operatorname{FV}(A_\sigma) \subseteq \{x_1, \dots, x_m\}$이다. $1 \le l \le m$에서 $s'(x_l) = b_l$인 할당 $s'$과 $1 \le i \le n$에서 $s(x_i) = b_{\sigma(i)}$인 할당 $s$를 잡으면 $x_i \in \operatorname{FV}(A)$에서 $s'(x_{\tau(i)}) = b_{\sigma(i)} = s(x_i)$이다. (i)과 (1)에서 주장이 나온다.

**(7)** $\operatorname{FV}(B) \subseteq \operatorname{FV}(Q x_j B) \cup \{x_j\} \subseteq \{x_1, \dots, x_N\}$이므로 $B$는 $N$-논리식이다. $B'$이 $(n+1)$-논리식이라는 것과 $\operatorname{cq}(B') = \operatorname{cq}(B)$는 (6)의 (ii)와 (iii)이다. $1 \le i \le n$에서 $s(x_i) = a_i$인 할당 $s$와 $d \in D$를 잡고 $\vec{c} = \vec{a} \frown \langle d \rangle$로 두자. (6)의 (ii)에 의해 $\mathfrak{M} \models B'[\vec{a}, d]$인 것은 정확히 $\mathfrak{M} \models B[c_{\sigma(1)}, \dots, c_{\sigma(N)}]$일 때이다. $x_i \in \operatorname{FV}(B)$라 하자. $i = j$이면 $c_{\sigma(j)} = c_{n+1} = d = s[d/x_j](x_j)$이다. $i \ne j$이면 $x_i \in \operatorname{FV}(Q x_j B)$이므로 $i \le n$이고 $c_{\sigma(i)} = c_i = a_i = s[d/x_j](x_i)$이다. 그래서 만족은 자유변수의 값으로 정해진다의 (2)와 (1)에 의해 $\mathfrak{M} \models B'[\vec{a}, d]$인 것은 정확히 $\mathfrak{M} \models B[s[d/x_j]]$일 때이다. 왼쪽에는 (2)의 (ii)를, 오른쪽에는 항의 값과 만족의 (2)의 (v)를 쓰면 주장이 나온다.

**(8)** 열의 길이 $k$에 대한 귀납이다. $k = 0$이면 $\top$은 모든 할당이 만족시키고 $\bot$은 어느 할당도 만족시키지 않으며(항의 값과 만족의 (2)의 (i)), $\operatorname{FV}(\top) = \operatorname{FV}(\bot) = \emptyset$이다. $k$에서 성립하면 $\bigwedge_{i=1}^{k+1} A_i = (\bigwedge_{i=1}^{k} A_i \land A_{k+1})$과 $\bigvee_{i=1}^{k+1} A_i = (\bigvee_{i=1}^{k} A_i \lor A_{k+1})$에 (2)의 (i)을 쓴다.

**(9)** (i) $1 \le i \le n$에서 $s(x_i) = a_i$인 할당 $s$에 구조의 축소와 확장의 (2)의 (ii)를 쓴다. (ii) 같은 $s$에서 $h \circ s$는 $x_i$에서 값이 $h(a_i)$인 할당이므로 [[isomorphic-structures|구조의 동형]]의 (3)과 (1)에서 나온다.
:::

## 예시와 반례

:::example[산술의 표준 모형에서 짝수]
[[structure-for-a-language|L-구조]]의 (4)의 산술의 표준 모형 $\mathfrak{N}$과 $1$-논리식
$$
A = \exists x_2\, (x_2 \mathbin{\dot{+}} x_2) \doteq x_1
$$
을 봅시다. (2)의 (ii)에 의해 $\mathfrak{N} \models A[a]$인 것은 정확히 $b + b = a$인 정수 $b \ge 0$이 있을 때, 곧 $a$가 짝수일 때입니다. 그래서 $\mathfrak{N} \models A[6]$이고 $\mathfrak{N} \not\models A[7]$입니다. $6$과 $7$은 값으로 쓰였고 $A$에는 나오지 않습니다.

$\sigma(1) = 2$인 함수 $\sigma : \{1\} \to \{1, 2\}$로 자리를 바꾸면 $m = 2$이므로 묶는 변수가 $x_3$이 되어
$$
A_\sigma = \exists x_3\, (x_3 \mathbin{\dot{+}} x_3) \doteq x_2
$$
입니다. 이것은 $2$-논리식이고 $\mathfrak{N} \models A_\sigma[a, b]$인 것은 정확히 $b$가 짝수일 때입니다.
:::

:::counterexample[자유변수의 이름만 바꾸면 만족이 달라지는 논리식]
$\mathfrak{N}$에서 $B = \exists x_2\, x_1 \mathrel{\dot{<}} x_2$를 봅시다. 모든 $a$에서 $a < a + 1$이므로 $\mathfrak{N} \models B[a]$입니다. $x_1$을 $x_2$로 바꾸려고 자유롭게 나오는 $x_1$의 자리에 $x_2$를 그대로 적으면 $\exists x_2\, x_2 \mathrel{\dot{<}} x_2$가 됩니다. 이것은 문장이고, $b < b$인 정수 $b$가 없으므로 $\mathfrak{N}$에서 거짓입니다. 넣은 $x_2$가 양화사에 묶여 버린 것입니다. 같은 자리 바꾸기를 (6)으로 하면 $\exists x_3\, x_2 \mathrel{\dot{<}} x_3$이 되고, 이것은 $2$-논리식으로서 모든 $a$, $b$에서 성립합니다.
:::

## 확인 질문

:::check[$A$가 $x_1 \mathrel{\dot{<}} x_2$이고 $\sigma : \{1, 2\} \to \{1\}$이 값이 늘 $1$인 함수이면 $A_\sigma$는 무엇인가?]
$x_1 \mathrel{\dot{<}} x_1$입니다. 자리를 바꾸는 함수는 단사가 아니어도 되고, 이때 (6)의 (ii)는 $\mathfrak{M} \models A_\sigma[b]$인 것이 정확히 $\mathfrak{M} \models A[b, b]$일 때라고 말합니다.
:::

:::check[$n = 0$일 때 $\mathfrak{M} \models A[\vec{a}]$는 무엇을 뜻하는가?]
길이 $0$인 열은 빈 기호열 $\varepsilon$ 하나뿐이고 $0$-논리식은 문장입니다. (4)의 (i)에 의해 이것은 문장 $A$가 $\mathfrak{M}$에서 참이라는 것과 같습니다.
:::

:::check[(5)의 (ii)에서 $c_1$이 $A$에 나오면 결론이 깨질 수 있는가?]
그렇습니다. $M = \{c_1\}$, $A$를 $\neg\, x_1 \doteq c_1$이라 하고, 정의역이 $\{1, 2\}$이고 $c_1$의 해석이 $1$인 구조 $\mathfrak{M}$에서 $a_1 = 2$를 넣어 봅시다. $2 \ne 1$이므로 $\mathfrak{M} \models A[2]$입니다. 그런데 $c_1$의 해석을 $2$로 바꾼 $\mathfrak{M}' = \mathfrak{M}[2/c_1]$에서 $A(c_1/x_1)$은 $\neg\, c_1 \doteq c_1$이므로 거짓입니다. $c_1$에 새 이름의 구실을 맡기면서 $A$에 이미 나오는 $c_1$의 뜻까지 바꾸었기 때문입니다.
:::
