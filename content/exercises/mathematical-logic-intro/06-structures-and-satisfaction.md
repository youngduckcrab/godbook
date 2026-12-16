---
written_by: Claude
status: reviewed
added: 2026-12-16
---

:::exercise[나머지 덧셈의 두 구조]
$L = \{\dot{0}, \dot{+}\}$을 산술의 언어 $L_A$([[structure-for-a-language|L-구조]]의 (4))의 두 기호로 된 언어라 하자. $n = 3, 4$마다 정의역이 $D_n = \{0, 1, \dots, n - 1\}$이고 $\dot{0}^{\mathfrak{M}_n} = 0$, $\dot{+}^{\mathfrak{M}_n}(a, b)$가 $a + b$를 $n$으로 나눈 나머지인 $L$-구조를 $\mathfrak{M}_n$이라 하자. 다음 세 $L$-문장을 생각한다.
$$
\begin{aligned}
A_1 &= \forall x_1\, ((x_1 \mathbin{\dot{+}} x_1) \mathbin{\dot{+}} x_1) \doteq \dot{0}, \\
A_2 &= \forall x_1 \exists x_2\, (x_1 \mathbin{\dot{+}} x_2) \doteq \dot{0}, \\
A_3 &= \exists x_1 (\neg\, x_1 \doteq \dot{0} \\
&\qquad \land (x_1 \mathbin{\dot{+}} x_1) \doteq \dot{0})
\end{aligned}
$$

1. $s(x_1) = 2$인 할당 $s$에서 항 $((x_1 \mathbin{\dot{+}} x_1) \mathbin{\dot{+}} x_1)$의 값을 $\mathfrak{M}_3$과 $\mathfrak{M}_4$에서 각각 구하라.
2. $A_1$, $A_2$, $A_3$이 $\mathfrak{M}_3$과 $\mathfrak{M}_4$에서 참인지 각각 판정하라.
:::

:::solution
1. [[satisfaction-in-a-structure|항의 값과 만족]]의 (1)에 의해 $x_1$의 값은 $2$이고, 안쪽 항 $(x_1 \mathbin{\dot{+}} x_1)$의 값은 $\dot{+}^{\mathfrak{M}_n}(2, 2)$, 바깥 항의 값은 $\dot{+}^{\mathfrak{M}_n}(\dot{+}^{\mathfrak{M}_n}(2, 2), 2)$이다. $\mathfrak{M}_3$에서는 $4$를 $3$으로 나눈 나머지 $1$, 다시 $1 + 2 = 3$의 나머지 $0$이므로 값은 $0$이다. $\mathfrak{M}_4$에서는 $4$의 나머지 $0$, 다시 $0 + 2$의 나머지 $2$이므로 값은 $2$이다.

2. 세 문장은 모두 $\operatorname{FV}(E) \subseteq \{x_1\}$인 $E$의 $\forall x_1 E$나 $\exists x_1 E$이므로 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (5)의 (ii), (iii)으로 판정한다. $s$는 아무 할당이다.

   *$A_1$.* 1과 같은 계산으로 $s[a/x_1]$ 아래에서 왼쪽 항의 값은 $3a$를 $n$으로 나눈 나머지이고 $\dot{0}$의 값은 $0$이다. 항의 값과 만족의 (2)의 (ii)에 의해 $\mathfrak{M}_n \models (\dots \doteq \dot{0})[s[a/x_1]]$인 것은 정확히 $n$이 $3a$를 나눌 때이다. $n = 3$이면 모든 $a \in D_3$에서 그러하므로 $\mathfrak{M}_3 \models A_1$이다. $n = 4$이면 $a = 1$에서 $3$은 $4$의 배수가 아니므로 $\mathfrak{M}_4 \not\models A_1$이다.

   *$A_2$.* $a \in D_n$마다 $b = 0$($a = 0$일 때)이나 $b = n - a$($a \ne 0$일 때)로 두면 $b \in D_n$이고 $a + b$를 $n$으로 나눈 나머지는 $0$이다. [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)의 (v)와 (3)의 (i)에 의해 $\mathfrak{M}_n \models (\exists x_2\, \dots)[s[a/x_1]]$이고, 이것이 모든 $a$에서 성립하므로 $n = 3$, $4$ 둘 다 $\mathfrak{M}_n \models A_2$이다.

   *$A_3$.* 항의 값과 만족의 (2)의 (iii), (iv)에 의해 $\mathfrak{M}_n \models (\dots)[s[a/x_1]]$인 것은 정확히 $a \ne 0$이고 $n$이 $2a$를 나눌 때이다. $n = 4$이면 $a = 2$가 그런 원소이므로 $\mathfrak{M}_4 \models A_3$이다. $n = 3$이면 $a = 1$, $2$에서 $2a = 2$, $4$가 $3$의 배수가 아니므로 그런 원소가 없고 $\mathfrak{M}_3 \not\models A_3$이다.

   정리하면 $\mathfrak{M}_3$에서는 $A_1$, $A_2$가 참이고 $A_3$이 거짓이며, $\mathfrak{M}_4$에서는 $A_2$, $A_3$이 참이고 $A_1$이 거짓이다.
:::

:::exercise[존재 양화사와 논리합, 논리곱]
$M$이 어휘이고 $\mathfrak{M}$이 $M$-구조이며, $x$가 변수이고 $A$, $B$가 $\operatorname{FV}(A) \subseteq \{x\}$, $\operatorname{FV}(B) \subseteq \{x\}$인 $M$-논리식이라 하자.

1. $\mathfrak{M} \models \exists x (A \lor B)$인 것은 정확히 $\mathfrak{M} \models \exists x A$이거나 $\mathfrak{M} \models \exists x B$일 때임을 보여라.
2. $\mathfrak{M} \models \exists x (A \land B)$이면 $\mathfrak{M} \models \exists x A$이고 $\mathfrak{M} \models \exists x B$임을 보여라.
3. 2의 거꾸로가 성립하지 않는 예를, 앞 문제의 $\mathfrak{M}_3$과 $A = (x_1 \doteq \dot{0})$, $B = \neg\, x_1 \doteq \dot{0}$으로 보여라.
:::

:::solution
[[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 정의식에 의해 $\operatorname{FV}((A \lor B)) = \operatorname{FV}(A) \cup \operatorname{FV}(B) \subseteq \{x\}$이고 $(A \land B)$도 같으므로, 여기 나오는 존재 양화는 모두 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (5)에 의해 문장이다. $s$를 아무 할당이라 한다.

1. 같은 (5)의 (iii)과 [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)의 (iv)에 의해 $\mathfrak{M} \models \exists x (A \lor B)$인 것은 정확히 어떤 $a \in D$에서 $\mathfrak{M} \models A[s[a/x]]$이거나 $\mathfrak{M} \models B[s[a/x]]$일 때이다. 이것은 "어떤 $a$에서 $\mathfrak{M} \models A[s[a/x]]$이다"와 "어떤 $a$에서 $\mathfrak{M} \models B[s[a/x]]$이다" 가운데 적어도 하나가 성립하는 것과 같고, 다시 (5)의 (iii)에 의해 $\mathfrak{M} \models \exists x A$이거나 $\mathfrak{M} \models \exists x B$인 것과 같다.

2. $\mathfrak{M} \models \exists x (A \land B)$이면 어떤 $a \in D$에서 $\mathfrak{M} \models A[s[a/x]]$이고 $\mathfrak{M} \models B[s[a/x]]$이다. 같은 $a$가 $\exists x A$와 $\exists x B$의 조건을 채운다.

3. $\mathfrak{M}_3$에서 $s[0/x_1]$은 $A$를 만족시키므로 $\mathfrak{M}_3 \models \exists x_1 A$이고, $s[1/x_1]$은 $B$를 만족시키므로 $\mathfrak{M}_3 \models \exists x_1 B$이다. 그러나 항의 값과 만족의 (2)의 (iii), (iv)에 의해 $s[a/x_1]$이 $(A \land B)$를 만족시키려면 $a = 0$이면서 $a \ne 0$이어야 하므로 그런 $a$는 없고, $\mathfrak{M}_3 \not\models \exists x_1 (A \land B)$이다. 증인이 둘 있어도 하나의 원소가 두 조건을 함께 채우지는 않는다.
:::

:::exercise[원소가 넷인 두 구조]
$L = \{\dot{+}\}$을 두 자리 함수 기호 $\dot{+} = f^2_1$ 하나의 언어라 하고, 정의역이 $D = \{0, 1, 2, 3\}$인 두 $L$-구조를 다음과 같이 정한다. $\mathfrak{Z}$에서는 $\dot{+}^{\mathfrak{Z}}(a, b)$가 $a + b$를 $4$로 나눈 나머지이고, $\mathfrak{K}$에서는 $\dot{+}^{\mathfrak{K}}$가 다음 표로 주어진다(행이 $a$, 열이 $b$).

| $\dot{+}^{\mathfrak{K}}(a, b)$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|
| $0$ | $0$ | $1$ | $2$ | $3$ |
| $1$ | $1$ | $0$ | $3$ | $2$ |
| $2$ | $2$ | $3$ | $0$ | $1$ |
| $3$ | $3$ | $2$ | $1$ | $0$ |

1. $L$-문장 $C = \forall x_1 \forall x_2\, (x_1 \mathbin{\dot{+}} x_1) \doteq (x_2 \mathbin{\dot{+}} x_2)$가 $\mathfrak{K}$에서 참이고 $\mathfrak{Z}$에서 거짓임을 보여라.
2. $\mathfrak{Z}$와 $\mathfrak{K}$가 동형이 아님을 보여라. 두 구조의 정의역 사이에 전단사가 있다는 것과 어긋나지 않는 까닭도 말하라.
:::

:::solution
1. [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (5)의 (ii)를 두 번 쓰고 [[satisfaction-in-a-structure|항의 값과 만족]]의 (3)의 (i), (iii)으로 $s[a/x_1][b/x_2]$에서 $x_1$, $x_2$의 값이 $a$, $b$임을 쓰면, 구조 $\mathfrak{A}$에서 $\mathfrak{A} \models C$인 것은 정확히 모든 $a, b \in D$에서 $\dot{+}^{\mathfrak{A}}(a, a) = \dot{+}^{\mathfrak{A}}(b, b)$일 때이다. 표의 대각선을 읽으면 $\dot{+}^{\mathfrak{K}}(a, a) = 0$이 모든 $a$에서 성립하므로 $\mathfrak{K} \models C$이다. $\mathfrak{Z}$에서는 $\dot{+}^{\mathfrak{Z}}(0, 0) = 0$, $\dot{+}^{\mathfrak{Z}}(1, 1) = 2$이므로 $a = 0$, $b = 1$에서 조건이 깨져 $\mathfrak{Z} \not\models C$이다.

2. $\mathfrak{Z} \cong \mathfrak{K}$라면 [[isomorphic-structures|구조의 동형]]의 (4)에 의해 같은 $L$-문장이 두 구조에서 참이어야 하는데, 1의 $C$가 그렇지 않다. 그래서 동형이 아니다. 동형사상은 전단사이면서 (a)의 조건, 곧 $h(\dot{+}^{\mathfrak{Z}}(a, b)) = \dot{+}^{\mathfrak{K}}(h(a), h(b))$를 지켜야 하므로, 정의역 사이의 전단사(예컨대 항등함수)가 있다는 것만으로는 동형이 되지 않는다.
:::

:::exercise[원소가 둘 이하라는 다른 문장]
$M$이 어휘이고 $\mathfrak{M}$이 정의역이 $D$인 $M$-구조라 하자. $M$-문장
$$
B = \exists x_1 \exists x_2 \forall x_3\, (x_3 \doteq x_1 \lor x_3 \doteq x_2)
$$
를 생각한다.

1. $\mathfrak{M} \models B$인 것은 정확히 $D$의 원소 $a$, $b$로서 $D \subseteq \{a, b\}$인 것이 있을 때임을 보여라.
2. $\mathfrak{M} \models B$인 것은 정확히 $\mathfrak{M} \models \neg A_{\ge 3}$일 때임을 보여라. 곧 $\{B\} \models \neg A_{\ge 3}$이고 $\{\neg A_{\ge 3}\} \models B$이며, 두 문장은 정확히 $D$가 유한집합이고 $|D| \le 2$인 구조에서 참이다($A_{\ge 3}$은 [[sentences-about-size|크기를 말하는 문장]]의 것).
:::

:::solution
1. $\operatorname{FV}(B) = \emptyset$이므로 $B$는 문장이다([[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 정의식). $s$를 아무 할당이라 하고 [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)의 (v)를 세 번 쓰면, $\mathfrak{M} \models B[s]$인 것은 정확히 어떤 $a, b \in D$에서 모든 $c \in D$에 대해 $s'' = s[a/x_1][b/x_2][c/x_3]$이 $(x_3 \doteq x_1 \lor x_3 \doteq x_2)$를 만족시킬 때이다. 같은 항목의 (3)의 (i)에 의해 $s''(x_3) = c$, $s''(x_1) = a$, $s''(x_2) = b$이므로(세 변수는 서로 다르다), (2)의 (ii), (iv)에 의해 그 조건은 $c = a$이거나 $c = b$라는 것이다. 곧 $\mathfrak{M} \models B[s]$인 것은 정확히 $D \subseteq \{a, b\}$인 $a, b \in D$가 있을 때이고, [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (3)에 의해 이것이 $\mathfrak{M} \models B$의 조건이다.

2. 크기를 말하는 문장의 (4)에 의해 $\mathfrak{M} \models A_{\ge 3}$인 것은 정확히 단사 $g : \{1, 2, 3\} \to D$가 있을 때이다.

   $\mathfrak{M} \models B$라 하고 $a$, $b$를 1의 원소라 하자. 함수 $g : \{1, 2, 3\} \to D$의 세 값은 모두 $a$나 $b$이다. $g(1) = g(2)$이면 단사가 아니고, 아니면 $g(1)$과 $g(2)$가 $a$, $b$ 가운데 서로 다른 것이므로 $g(3)$은 둘 가운데 하나와 같아 역시 단사가 아니다. 그래서 단사가 없고 $\mathfrak{M} \not\models A_{\ge 3}$, 곧 $\mathfrak{M} \models \neg A_{\ge 3}$이다([[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (4)의 (ii)).

   거꾸로 $\mathfrak{M} \models \neg A_{\ge 3}$이라 하자. $D$는 공집합이 아니므로 $a \in D$가 있다. $D \subseteq \{a\}$이면 $b = a$로 두면 된다. 아니면 $b \in D$, $b \ne a$가 있다. 이때 $c \in D$가 $a$와도 $b$와도 다르면 $1, 2, 3$을 $a$, $b$, $c$로 보내는 함수가 단사가 되어 $\mathfrak{M} \models A_{\ge 3}$이므로 가정과 어긋난다. 그래서 $D \subseteq \{a, b\}$이고 1에 의해 $\mathfrak{M} \models B$이다.

   두 문장이 같은 구조에서 참이므로 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 정의에 의해 서로가 서로의 논리적 귀결이다. 크기를 말하는 문장의 (6)을 $n = 2$에 쓰면 그 구조는 정확히 $D$가 유한집합이고 $|D| \le 2$인 구조이다. $B$와 $\neg A_{\ge 3}$은 다른 기호열이지만 참이 되는 구조가 같다.
:::

:::exercise[논리합은 타당한데 성분은 타당하지 않은 예]
$M$을 아무 어휘라 하고 $A_{\ge 2}$를 [[sentences-about-size|크기를 말하는 문장]]의 것이라 하자.

1. $(A_{\ge 2} \lor \neg A_{\ge 2})$가 타당함을 보여라.
2. $A_{\ge 2}$도 $\neg A_{\ge 2}$도 타당하지 않음을 보여라.
3. "$\Gamma \models (A \lor B)$이면 $\Gamma \models A$이거나 $\Gamma \models B$이다"가 일반적으로 성립하지 않음을 보여라. 한 구조 $\mathfrak{M}$에서는 "$\mathfrak{M} \models (A \lor B)$이면 $\mathfrak{M} \models A$이거나 $\mathfrak{M} \models B$"가 성립한다는 것과 비교하라.
:::

:::solution
크기를 말하는 문장의 (1)에 의해 $A_{\ge 2}$는 $M$-문장이다.

1. $\mathfrak{M}$이 아무 $M$-구조이면 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (4)의 (ii)에 의해 $\mathfrak{M} \models A_{\ge 2}$와 $\mathfrak{M} \models \neg A_{\ge 2}$ 가운데 하나가 성립하고, 같은 (4)의 (iii)에 의해 $\mathfrak{M} \models (A_{\ge 2} \lor \neg A_{\ge 2})$이다. 그래서 이 문장은 타당하다.

2. [[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 (4)에 의해 정의역이 $\{1\}$인 $M$-구조 $\mathfrak{M}_1$과 정의역이 $\{1, 2\}$인 $M$-구조 $\mathfrak{M}_2$가 있다. $\{1\}$은 유한집합이고 원소가 $1$개이므로 크기를 말하는 문장의 (6)을 $n = 1$에 쓰면 $\mathfrak{M}_1 \models \neg A_{\ge 2}$, 곧 $\mathfrak{M}_1 \not\models A_{\ge 2}$이다. 그래서 $A_{\ge 2}$는 타당하지 않다. $\{1, 2\}$의 항등함수는 $\{1, 2\}$에서 정의역으로의 단사이므로 같은 항목의 (4)에 의해 $\mathfrak{M}_2 \models A_{\ge 2}$, 곧 $\mathfrak{M}_2 \not\models \neg A_{\ge 2}$이다. 그래서 $\neg A_{\ge 2}$도 타당하지 않다.

3. $\Gamma = \emptyset$, $A = A_{\ge 2}$, $B = \neg A_{\ge 2}$로 두면 1과 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 (4)에 의해 $\emptyset \models (A \lor B)$이지만, 2와 같은 (4)에 의해 $\emptyset \not\models A$이고 $\emptyset \not\models B$이다. 한 구조에서는 논리합이 참이면 성분 하나가 그 구조에서 참이지만, 어느 성분이 참인지가 구조마다 다를 수 있다($\mathfrak{M}_1$에서는 $B$, $\mathfrak{M}_2$에서는 $A$). $\Gamma \models$는 모든 모형에 대한 말이므로 성분 하나를 모든 모형에 걸쳐 고정할 수 없다.
:::
