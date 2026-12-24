---
title: 계수가 부호표를 정한다
title_en: Coefficients Determine the Sign Table
aliases: [매개변수가 있는 부호표, 부호표를 정하는 다항식, sign table with parameters, Cohen–Hörmander algorithm, 코언–회르만더 방법]
kind: theorem
proof: full
field: logic-foundations
msc: ["03C10", "12D10", "14P10"]
level: undergrad
summary: "계수가 매개변수인 다항식 몇 개의 부호표는, 매개변수의 정수 계수 다항식 유한 개의 부호로 정해진다. 그 유한 개는 실폐체를 어느 것으로 잡아도 같다. 최고차계수가 0 인 경우를 나누고, 최고차인 다항식을 도함수와 나머지로 바꾸는 일을 되풀이하는 귀납법으로 증명한다."
requires: [finite-set, mathematical-induction, strong-induction, ordered-field, real-closed-field, sign-table, pseudo-division-with-parameters, fields-as-structures, polynomial-ring-in-several-variables, substitution-in-several-variables, properties-of-polynomial-rings-in-several-variables, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, formal-derivative, integral-domain, characteristic-of-a-ring, ring-homomorphism, sqrt2-is-irrational]
sources:
  - ref: cohen-mahboubi-real-closed-fields
    loc: "1절 Introduction p.2; 6.2.1절 From one existential to the general case와 6.2.2절 Formal transformation of a procedure p.31"
    checked: original
    note: "출처 p.2 는 양화사 제거의 대수적 증명들이 변수 n + 1 개의 다항식 모임에서 마지막 변수를 없앤 변수 n 개의 다항식 모임을 만든다는 하나의 생각에 기댄다고 적는다. (1)의 집합 G 가 그런 모임이다. 같은 쪽은 헤르만더가 폴 코언의 생각을 따라 적은 증명이 있고 그 방법이 'only used repeated Euclidean divisions and simple derivatives' 라고 적는다. 이 항목의 증명은 이 사이트가 쓴 것이고, 도함수와 나머지를 되풀이한다는 점에서 그 방법과 같은 쪽에 있다. 출처가 스스로 택한 방법은 유사 나머지의 열로 하는 다른 방법이며, 6.2절에서는 값에 대한 계산을 항에 대한 계산으로 옮겨, 다항식의 계수가 다른 변수의 항일 때에도 존재 양화사 하나를 없앤다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-23
---

:::statement
$n$이 $0$ 이상인 정수이고 $A = \mathbb{Z}[X_1, \dots, X_n]$은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. $n = 0$이면 $A$의 원소는 모두 상수 다항식이고 정수로 읽는다. 체 $R$의 원소의 길이 $n$인 열 $\vec{a}$와 $h \in A$, $f \in A[Y]$에 대하여 값 $h(\vec{a}) \in R$과 다항식 $f(\vec{a}, Y) \in R[Y]$는 [[fields-as-structures|체를 구조로 보기]]의 것이다. $f(\vec{a}, Y)$는 $f$의 계수마다 $\vec{a}$에서의 값을 구해 만든 다항식이고, 차수가 $f$의 차수보다 작을 수 있다. 부호 $\operatorname{sgn}$은 [[ordered-field|순서체]]의 것이고, 실폐체는 [[real-closed-field|실폐체]]의 것이며, $\operatorname{sgn}(f_1, \dots, f_s)(y)$와 부호표 $\operatorname{ST}_R$은 [[sign-table|부호표]]의 것이다. 자연수 $s$와 $f_1, \dots, f_s \in A[Y]$를 정한다. 영다항식과 상수 다항식이 있어도 되고, 같은 것이 여러 번 있어도 된다.

**부호표를 정하는 집합.** 유한집합 $G \subseteq A$가 다음을 만족하면 $G$가 **$f_1, \dots, f_s$의 부호표를 정한다**고 한다: $R$, $R'$이 실폐체이고 $\vec{a}$, $\vec{a}'$이 각각 $R$, $R'$의 원소의 길이 $n$인 열이며, 모든 $g \in G$에서 $\operatorname{sgn} g(\vec{a}) = \operatorname{sgn} g(\vec{a}')$이면
$$
\begin{aligned}
&\operatorname{ST}_R(f_1(\vec{a}, Y), \dots, f_s(\vec{a}, Y)) \\
&= \operatorname{ST}_{R'}(f_1(\vec{a}', Y), \dots, f_s(\vec{a}', Y))
\end{aligned}
$$
이다. $R = R'$이어도 된다.

다음이 성립한다.

1. (계수가 부호표를 정한다) $f_1, \dots, f_s$의 부호표를 정하는 유한집합 $G \subseteq A$가 있다.
2. (한꺼번에 갖는 부호) $G$가 $f_1, \dots, f_s$의 부호표를 정하고 $v \in \{-1, 0, 1\}^s$라 하자. 그러면 $G$에서 $\{-1, 0, 1\}$로의 함수의 집합 $\Delta_v$가 있어, 모든 실폐체 $R$과 $R$의 원소의 길이 $n$인 모든 열 $\vec{a}$에서 다음 두 조건이 동치이다.
   - (가) 어떤 $y \in R$에서 $1 \le i \le s$인 모든 $i$에 대하여 $\operatorname{sgn} f_i(\vec{a}, y) = v_i$이다.
   - (나) $g \in G$에서 값이 $\operatorname{sgn} g(\vec{a})$인 함수가 $\Delta_v$에 속한다.
3. (정수 계수) $f_1, \dots, f_s \in \mathbb{Z}[Y]$이면, 계수를 옮긴 다항식들의 부호표가 모든 실폐체에서 같다.
4. (공통의 순서체) $K$가 순서체이고 $R$, $R'$이 실폐체이며, $\varphi : K \to R$과 $\varphi' : K \to R'$이 $1$을 $1$로 보내고 순서를 지키는 환 준동형이라 하자. 순서를 지킨다는 것은 $K$에서 $a < b$이면 $\varphi(a) < \varphi(b)$라는 것이다. $h_1, \dots, h_s \in K[Y]$이면
   $$
   \begin{aligned}
   &\operatorname{ST}_R(h_1^{\varphi}, \dots, h_s^{\varphi}) \\
   &\quad = \operatorname{ST}_{R'}(h_1^{\varphi'}, \dots, h_s^{\varphi'})
   \end{aligned}
   $$
   이다. $h^{\varphi}$은 계수를 $\varphi$로 옮긴 다항식이다.
:::

:::english
Let $n \ge 0$ be an integer and $A = \mathbb{Z}[X_1, \dots, X_n]$; for $n = 0$ the elements of $A$ are constants, read as integers. For a sequence $\vec{a}$ of length $n$ of elements of a field $R$, $h \in A$ and $f \in A[Y]$, let $h(\vec{a}) \in R$ be the value and $f(\vec{a}, Y) \in R[Y]$ the polynomial obtained by evaluating the coefficients at $\vec{a}$; its degree may be smaller than that of $f$. Fix a natural number $s$ and $f_1, \dots, f_s \in A[Y]$. Zero and constant polynomials and repetitions are allowed.

**Sets that determine the sign table.** A finite set $G \subseteq A$ **determines the sign table of $f_1, \dots, f_s$** if the following holds: whenever $R$, $R'$ are real closed fields, $\vec{a}$, $\vec{a}'$ are sequences of length $n$ of elements of $R$, $R'$, and $\operatorname{sgn} g(\vec{a}) = \operatorname{sgn} g(\vec{a}')$ for all $g \in G$, then
$$
\begin{aligned}
&\operatorname{ST}_R(f_1(\vec{a}, Y), \dots, f_s(\vec{a}, Y)) \\
&= \operatorname{ST}_{R'}(f_1(\vec{a}', Y), \dots, f_s(\vec{a}', Y)).
\end{aligned}
$$
The case $R = R'$ is allowed. The following hold.

1. (Coefficients determine the sign table) There is a finite set $G \subseteq A$ that determines the sign table of $f_1, \dots, f_s$.
2. (Simultaneous signs) Let $G$ determine the sign table of $f_1, \dots, f_s$ and let $v \in \{-1, 0, 1\}^s$. Then there is a set $\Delta_v$ of functions from $G$ to $\{-1, 0, 1\}$ such that for every real closed field $R$ and every sequence $\vec{a}$ of length $n$ of elements of $R$ the following are equivalent.
   - (a) There is $y \in R$ with $\operatorname{sgn} f_i(\vec{a}, y) = v_i$ for all $1 \le i \le s$.
   - (b) The function with value $\operatorname{sgn} g(\vec{a})$ at $g \in G$ belongs to $\Delta_v$.
3. (Integer coefficients) If $f_1, \dots, f_s \in \mathbb{Z}[Y]$, then the sign table of the polynomials with transferred coefficients is the same in all real closed fields.
4. (A common ordered field) Let $K$ be an ordered field, $R$, $R'$ real closed fields, and $\varphi : K \to R$, $\varphi' : K \to R'$ ring homomorphisms that send $1$ to $1$ and preserve the order, that is, $a < b$ in $K$ implies $\varphi(a) < \varphi(b)$. If $h_1, \dots, h_s \in K[Y]$, then
   $$
   \begin{aligned}
   &\operatorname{ST}_R(h_1^{\varphi}, \dots, h_s^{\varphi}) \\
   &\quad = \operatorname{ST}_{R'}(h_1^{\varphi'}, \dots, h_s^{\varphi'}),
   \end{aligned}
   $$
   where $h^{\varphi}$ is obtained by applying $\varphi$ to the coefficients.
:::

## 직관

이차식 $x_1Y^2 + x_2Y + x_3$에 실근이 몇 개 있는지는 근을 구하지 않아도 압니다. $x_1$이 $0$이 아니면 $x_2^2 - 4x_1x_3$의 부호를 보면 되고, $x_1$이 $0$이면 $x_2$와 $x_3$을 보면 됩니다. 이 항목은 차수가 더 높거나 다항식이 여러 개여도 사정이 같다고 말합니다. 계수로 만든 식을 유한 개 준비해 두고 그 부호만 물으면, 근들이 어떤 차례로 놓이고 그 사이에서 부호가 무엇인지가 모두 정해집니다.

방법은 [[sign-table|부호표]]의 규칙을 계수가 글자인 채로 되풀이하는 것입니다. 차수가 가장 큰 다항식 하나를 도함수로 바꾸고, 그것을 다른 다항식들로 나눈 나머지를 목록에 더합니다. 목록은 길어지지만 가장 큰 차수를 갖는 다항식은 하나 줄어듭니다. 이 일을 거듭하면 상수만 남고, 상수의 부호는 그대로 물어볼 식이 됩니다.

걸리는 곳은 최고차계수입니다. 글자로는 이차식이어도 $x_1 = 0$인 곳에서는 일차식이고, 그곳에서 나눗셈을 하면 $0$으로 나누게 됩니다. 그래서 계수마다 $0$인지 아닌지를 먼저 묻고 경우를 나눕니다. 경우는 유한 개이고, $0$이 된 항을 떼어 낸 다항식은 차수가 더 작습니다.

## 증명

:::idea
차수의 상한 $D$에 대한 귀납 안에서, 차수가 정확히 $D$인 다항식의 개수 $k$에 대한 귀납을 한다. 먼저 모든 계수를 $G$에 넣어, 어느 계수의 값이 $0$인지에 따라 다항식을 앞에서 자른다. 자른 뒤에 차수가 $D$인 것이 줄었으면 귀납 가정을 쓴다. 줄지 않았으면 그 가운데 하나를 도함수로 바꾸고 나머지들을 더한다. 그러면 개수가 하나 줄고, 부호표의 (4)의 규칙이 원래의 부호표를 되돌려 준다.
:::

:::hint
$\vec{a}$에서 값이 $0$이 되는 계수가 어느 것인지 알면 $f_i(\vec{a}, Y)$의 차수와 최고차계수를 안다. 가능한 경우는 몇 가지인가?
:::

:::hint
차수가 $D$인 $f_p$를 $f_p'$으로 바꾸고 나머지 $r_1, \dots, r_s$를 더한 목록에서, 차수가 $D$인 것은 몇 개인가?
:::

:::hint
부호표의 (4)의 규칙 $\Phi_{s, p, d, \varepsilon}$은 실폐체에 달려 있지 않다. $\vec{a}$와 $\vec{a}'$에서 $s$, $p$, $d$, $\varepsilon$이 같게 하려면 무엇의 부호가 같으면 되는가?
:::

:::proof
$\mathbb{Z}$가 정역이므로 [[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (1)에 의해 $A$는 정역이다. $R$이 순서체이면 [[ordered-field|순서체]]의 (2)에 의해 $\operatorname{char} R = 0$이다. $h$에 $h(\vec{a})$를 대응시키는 함수 $A \to R$는 $1$을 $1$로 보내는 환 준동형이고, $f(\vec{a}, Y)$는 $f$의 계수를 이 준동형으로 옮긴 것이다. $G$가 $f_1, \dots, f_s$의 부호표를 정하면 $G$를 포함하는 $A$의 모든 유한 부분집합도 그러하다.

**(1)** $f \in A[Y]$의 차수는 $A[Y]$에서의 차수이고, 영다항식에는 차수가 없다. 정수 $D \ge 0$에 대하여 다음 명제를 $Q(D)$라 하자.

$Q(D)$: 모든 자연수 $s$와, $0$이 아닌 것의 차수가 모두 $D$ 이하인 $A[Y]$의 원소의 모든 열 $f_1, \dots, f_s$에 대하여, 그 부호표를 정하는 유한집합이 있다.

$D$에 대한 귀납으로 모든 $Q(D)$를 보인다. $f_1, \dots, f_s$가 주어지면 $0$이 아닌 것의 차수보다 작지 않은 $D$가 있으므로 이것으로 충분하다. 모두 영다항식이면 $D = 0$으로 둔다.

*$D = 0$일 때.* 모든 $f_i$는 상수 다항식 $b_i \in A$이다. 영다항식이면 $b_i = 0$이다. $G = \{b_1, \dots, b_s\}$로 둔다. $f_i(\vec{a}, Y)$는 값이 $b_i(\vec{a})$인 상수 다항식이므로, 부호표의 (6)에 의해 부호표는 항 하나 $(\operatorname{sgn} b_1(\vec{a}), \dots, \operatorname{sgn} b_s(\vec{a}))$이고 $G$의 원소의 부호로 정해진다.

*$D \ge 1$일 때.* $Q(D-1)$이 참이라 하자. $0$이 아닌 것의 차수가 모두 $D$ 이하인 열 $f_1, \dots, f_s$에서 $\deg f_i = D$인 번호 $i$의 개수를 $k$라 하고, 부호표를 정하는 유한집합이 있다는 것을 $k$에 대한 귀납으로 보인다. 이때 $s$는 정해 두지 않는다. 곧 귀납 가정은 길이가 얼마이든, $0$이 아닌 것의 차수가 모두 $D$ 이하이고 차수가 $D$인 번호가 $k$개보다 적은 모든 열에 대한 것이다. $k = 0$이면 $0$이 아닌 것의 차수가 모두 $D - 1$ 이하이므로 $Q(D-1)$에서 나온다. $k \ge 1$이라 하자.

*첫째: 경우 나누기.* $f_i$의 $j$차 계수를 $c_{i,j}$라 하고, $C$를 $1 \le i \le s$, $0 \le j \le D$인 모든 $c_{i,j}$의 집합이라 하자. $f_{i, \le j} = \sum_{l=0}^{j} c_{i,l} Y^l$로 둔다. $\mathcal{H}$를, 각 $h_i$가 $0$이거나 $c_{i,j} \ne 0$인 어떤 $j \in \{0, \dots, D\}$에서의 $f_{i, \le j}$인 열 $h = (h_1, \dots, h_s)$ 전체의 집합이라 하자. $\mathcal{H}$는 유한집합이다. $h \in \mathcal{H}$이고 $\vec{a}$가 실폐체 $R$의 원소의 길이 $n$인 열일 때, 모든 $i$에서 다음이 성립하면 $\vec{a}$가 $h$에 **맞는다**고 하자.

- $f_i(\vec{a}, Y) = h_i(\vec{a}, Y)$이고, $h_i \ne 0$이면 $h_i$의 최고차계수의 $\vec{a}$에서의 값이 $0$이 아니다.

[[pseudo-division-with-parameters|매개변수가 있는 나머지]]의 (4)를 $N = D$로 두고 $f_i$마다 쓰면, 모든 $\vec{a}$가 어떤 $h \in \mathcal{H}$에 맞고, 그 $h$는 어느 $c_{i,j}$의 값이 $0$인지로 정해진다(모든 $c_{i,j}(\vec{a})$가 $0$이면 $h_i = 0$이고, 아니면 $c_{i,j}(\vec{a}) \ne 0$인 가장 큰 $j$에서 $h_i = f_{i, \le j}$이다. 이때 $c_{i,j} \ne 0$이다). 따라서 $C$의 모든 원소의 부호가 $\vec{a}$와 $\vec{a}'$에서 같으면 둘은 같은 $h$에 맞는다.

이제 $h \in \mathcal{H}$마다 다음을 만족하는 유한집합 $G_h \subseteq A$가 있다는 것을 보이면 된다.

$(\ast)$ $\vec{a}$와 $\vec{a}'$이 모두 $h$에 맞고 $C \cup G_h$의 모든 원소의 부호가 $\vec{a}$와 $\vec{a}'$에서 같으면, $f_1, \dots, f_s$에 $\vec{a}$와 $\vec{a}'$을 넣은 것의 부호표가 같다.

실제로 그러면 $G = C \cup \bigcup_{h \in \mathcal{H}} G_h$는 유한집합이고 $f_1, \dots, f_s$의 부호표를 정한다.

$h \in \mathcal{H}$를 하나 정하자. $0$이 아닌 $h_i$의 차수는 $f_i$의 차수 이하이므로, $\deg h_i = D$인 번호 $i$의 개수는 $k$ 이하이다.

*둘째: 개수가 $k$보다 적을 때.* $k$에 대한 귀납 가정에 의해 $h_1, \dots, h_s$의 부호표를 정하는 유한집합이 있다. 그것을 $G_h$로 둔다. $\vec{a}$가 $h$에 맞으면 $f_i(\vec{a}, Y) = h_i(\vec{a}, Y)$이므로 $(\ast)$가 성립한다.

*셋째: 개수가 $k$일 때.* $k \ge 1$이므로 $\deg h_p = D$인 가장 작은 $p$가 있다. $h_p$의 최고차계수를 $c$라 하자. $c$는 $C$의 원소이다. $g_p = h_p'$, $i \ne p$이면 $g_i = h_i$로 둔다. [[formal-derivative|형식적 도함수]]의 정의에 의해 $h_p'$의 $D - 1$차 계수는 $D \cdot c$이고 그보다 높은 차수의 계수는 $0$이다. $\operatorname{char} A = 0$이고 $A$는 정역이므로 $D \cdot c \ne 0$이다([[characteristic-of-a-ring|환의 표수]]의 (3), (4)와 (5)의 (ii)). 따라서 $\deg g_p = D - 1$이고 그 최고차계수는 $D \cdot c$이다.

$g_i \ne 0$이고 $e_i = \deg g_i \ge 1$인 $i$에서는 $g_i$의 최고차계수를 $c_i$라 하고, $D < e_i + 2D$이므로 매개변수가 있는 나머지의 (1)에 의해
$$
c_i^{2D} h_p = u_i g_i + r_i
$$
이고 $r_i = 0$이거나 $\deg r_i < e_i$인 $u_i, r_i \in A[Y]$를 잡는다. 그 밖의 $i$에서는 $r_i = 0$으로 둔다. 길이 $2s$인 열
$$
g_1, \dots, g_s,\ r_1, \dots, r_s
$$
에서 $0$이 아닌 것의 차수는 모두 $D$ 이하이다. 차수가 $D$인 번호를 세면, $g_p$의 차수는 $D - 1$이고 $r_i$의 차수는 $e_i \le D$보다 작으며 $i \ne p$에서 $g_i = h_i$이므로 정확히 $k - 1$개이다. $k$에 대한 귀납 가정에 의해 이 열의 부호표를 정하는 유한집합이 있다. 그것을 $G_h$로 둔다.

$(\ast)$를 보인다. $\vec{a}$가 $h$에 맞는 $R$의 원소의 열이라 하자. $f_i(\vec{a}, Y) = h_i(\vec{a}, Y)$이고, $h_i \ne 0$이면 이 다항식의 차수는 $\deg h_i$, 최고차계수는 $h_i$의 최고차계수의 값이다. 특히 $f_p(\vec{a}, Y)$의 차수는 $D$이고 최고차계수는 $c(\vec{a}) \ne 0$이다. 형식적 도함수의 (7)에 의해 $g_p(\vec{a}, Y)$는 $f_p(\vec{a}, Y)$의 형식적 도함수이고, 그 최고차계수 $D \cdot c(\vec{a})$는 $\operatorname{char} R = 0$이므로 $0$이 아니다. 따라서 $g_i \ne 0$인 모든 $i$에서 $g_i(\vec{a}, Y)$의 차수는 $\deg g_i$이고, 최고차계수의 값은 $0$이 아니다. $e_i \ge 1$인 $i$에서 매개변수가 있는 나머지의 (2)에 의해
$$
\begin{aligned}
&c_i(\vec{a})^{2D} f_p(\vec{a}, Y) \\
&\quad = u_i(\vec{a}, Y)\, g_i(\vec{a}, Y) + r_i(\vec{a}, Y)
\end{aligned}
$$
이고, 순서체의 (6)의 (ii)에 의해 $c_i(\vec{a})^{2D} > 0$이다. $g_i(\vec{a}, Y)$가 $0$이거나 $0$차인 $i$에서는 $r_i(\vec{a}, Y) = 0$이다. 그러므로 $\varepsilon = \operatorname{sgn} c(\vec{a})$로 두면 부호표의 (4)의 가정이 모두 성립하고
$$
\begin{aligned}
&\operatorname{ST}_R(f_1(\vec{a}, Y), \dots, f_s(\vec{a}, Y)) \\
&\quad = \Phi_{s, p, D, \varepsilon}\bigl(\operatorname{ST}_R(g_1(\vec{a}, Y), \\
&\qquad\quad \dots, r_s(\vec{a}, Y))\bigr)
\end{aligned}
$$
이다. 오른쪽 부호표는 길이 $2s$인 열 $g_1, \dots, g_s, r_1, \dots, r_s$에 $\vec{a}$를 넣은 것의 부호표이다. 근이 하나도 없어 부호표가 항 하나인 경우도 부호표의 (4)에 들어 있다. $h$에 맞는 $R'$의 원소의 열 $\vec{a}'$에서도 같은 $s$, $p$, $D$로 같은 식이 성립한다. $C \cup G_h$의 원소의 부호가 $\vec{a}$와 $\vec{a}'$에서 같다고 하자. $c \in C$이므로 $\varepsilon$이 같고, $G_h$를 잡은 방법에 의해 오른쪽의 두 부호표가 같다. $\Phi_{s, p, D, \varepsilon}$은 실폐체에 달려 있지 않으므로 왼쪽의 두 부호표도 같다. 이것이 $(\ast)$이다.

이로써 $k$에 대한 귀납과 $D$에 대한 귀납이 끝난다.

**(2)** $G$에서 $\{-1, 0, 1\}$로의 함수 $w$ 가운데, 어떤 실폐체 $R$과 $R$의 원소의 길이 $n$인 어떤 열 $\vec{a}$에서 (가)가 성립하고 모든 $g \in G$에서 $w(g) = \operatorname{sgn} g(\vec{a})$인 것 전체의 집합을 $\Delta_v$라 하자. (가)이면 (나)인 것은 정의에서 바로 나온다. 거꾸로 $R'$과 $\vec{a}'$이 (나)를 만족한다고 하자. 그러면 (가)를 만족하는 $R$과 $\vec{a}$로서 모든 $g \in G$에서 $\operatorname{sgn} g(\vec{a}) = \operatorname{sgn} g(\vec{a}')$인 것이 있다. 부호표의 (2)에 의해 $v$는 $\vec{a}$를 넣은 부호표의 항이고, 두 부호표가 같으므로 $\vec{a}'$을 넣은 부호표의 항이다. 다시 부호표의 (2)에 의해 $R'$과 $\vec{a}'$이 (가)를 만족한다.

**(3)** $n = 0$으로 두고 $\mathbb{Z}$의 원소를 $A$의 상수 다항식으로 읽으면 (1)에 의해 부호표를 정하는 유한집합 $G$가 있고, $G$의 원소는 정수이다. $R$이 순서체이면 정수 $m$의 값 $m \cdot 1 \in R$의 부호는 순서체의 (3)에 의해 정수 $m$의 부호이고 $R$에 달려 있지 않다. 원소의 길이 $0$인 열은 빈 열 하나이므로, 모든 실폐체에서 부호표가 같다.

**(4)** $h_1, \dots, h_s$ 가운데 $0$이 아닌 것의 차수가 모두 $d$ 이하인 $d \ge 0$을 잡고 $n = s(d + 1)$이라 하자. $h_i$의 $j$차 계수를 $a_{(i-1)(d+1) + j + 1}$로 써서 $K$의 원소의 길이 $n$인 열 $\vec{a}$를 정하고
$$
f_i = \sum_{j=0}^{d} X_{(i-1)(d+1) + j + 1} Y^j \in A[Y]
$$
로 둔다. $f_i(\vec{a}, Y) = h_i$이고, $f_i(\varphi \circ \vec{a}, Y) = h_i^{\varphi}$, $f_i(\varphi' \circ \vec{a}, Y) = h_i^{\varphi'}$이다. (1)로 $f_1, \dots, f_s$의 부호표를 정하는 $G$를 잡는다. $g \in G$에서 체를 구조로 보기의 (2)의 (ii)에 의해 $g(\varphi \circ \vec{a}) = \varphi(g(\vec{a}))$이다. $\varphi$는 $0$을 $0$으로 보내고 순서를 지키므로 $\operatorname{sgn} \varphi(x) = \operatorname{sgn} x$이다. $\varphi'$도 같으므로
$$
\begin{aligned}
\operatorname{sgn} g(\varphi \circ \vec{a}) &= \operatorname{sgn} g(\vec{a}) \\
&= \operatorname{sgn} g(\varphi' \circ \vec{a})
\end{aligned}
$$
이다. 따라서 두 부호표가 같다.
:::

## 예시와 반례

:::example[이차식에서 판별식이 나오는 과정]
$n = 3$, $s = 1$이고 $f = X_1Y^2 + X_2Y + X_3$이라 합시다. 증명을 그대로 따라가 봅니다. $D = 2$, $k = 1$이고 계수 $X_1, X_2, X_3$이 $G$에 들어갑니다.

$X_1$의 값이 $0$이 아닌 경우에는 $f$를 $g = 2X_1Y + X_2$로 바꾸고, $(2X_1)^4 f$를 $g$로 나눈 나머지
$$
r = 4X_1^3(4X_1X_3 - X_2^2)
$$
을 더합니다. 다음 단계에서 $g$는 다시 $2X_1$로 바뀌고 남는 것은 상수뿐입니다. $X_1$의 값이 $0$인 경우에는 $f$가 $X_2Y + X_3$이나 $X_3$으로 잘리고, 새로 물을 것은 생기지 않습니다. 자연수를 곱한 것은 부호가 같으므로 빼면
$$
\begin{aligned}
G = \{&X_1,\ X_2,\ X_3, \\
&X_1^3(4X_1X_3 - X_2^2)\}
\end{aligned}
$$
가 부호표를 정합니다. $X_1$의 값이 $0$이 아닐 때 마지막 다항식의 부호는, $X_1$의 부호를 알고 있으므로 $x_2^2 - 4x_1x_3$의 부호를 아는 것과 같습니다. 학교에서 배운 판별식이 나눗셈의 나머지로 나타났습니다.

예를 들어 $x_1 > 0$이고 $x_2^2 - 4x_1x_3 > 0$이면 어느 실폐체에서나 부호표는 $1, 0, -1, 0, 1$입니다.
:::

:::counterexample[계수의 부호만으로 부호표를 정하려는 시도]
$Y^2 - 3Y + 1$과 $Y^2 - Y + 1$은 대응하는 계수의 부호가 모두 같습니다. 판별식은 $5$와 $-3$이므로 $\mathbb{R}$에서 앞의 부호표는 $1, 0, -1, 0, 1$이고 뒤의 부호표는 항 하나 $1$입니다. 앞의 예에서 $\{X_1, X_2, X_3\}$은 $f$의 부호표를 정하지 않습니다.
:::

:::counterexample[실폐체가 아닌 순서체에서 (3)과 같은 주장]
$f = Y^2 - 2$라 합시다. $\mathbb{R}$에는 $f(y) = 0$인 $y$가 있지만 $\mathbb{Q}$에는 없습니다([[sqrt2-is-irrational|√2는 무리수이다]]). $f$의 계수는 정수이고 정수의 부호는 두 순서체에서 같습니다. 그런데도 $f$가 갖는 부호가 다르므로, 정수의 부호로 모든 것이 정해진다는 말은 순서체 전체에서는 거짓입니다. $\mathbb{Q}$는 실폐체가 아닙니다([[real-closed-field|실폐체]]의 (7)).
:::

## 확인 질문

:::check[G 의 다항식의 값이 0 인지 아닌지만 같아도 부호표가 같은가?]
아닙니다. $n = 1$, $f = Y^2 + X_1$이라 하고 $\mathbb{R}$에서 봅시다. $G \subseteq \mathbb{Z}[X_1]$이 유한집합이면 $G$의 $0$이 아닌 원소들의 근은 모두 합쳐 유한 개입니다. 그래서 어느 근도 아닌 양수 $a$와 음수 $a'$을 잡을 수 있고, $G$의 모든 원소가 $a$와 $a'$에서 똑같이 $0$이거나 똑같이 $0$이 아닙니다. 그런데 $Y^2 + a$의 부호표는 항 하나 $1$이고 $Y^2 + a'$의 부호표는 $1, 0, -1, 0, 1$입니다. 그래서 어떤 $G$를 잡아도 모자랍니다.
:::

:::check[증명의 귀납은 목록이 길어지는데도 왜 끝나는가?]
세는 것이 목록의 길이가 아니기 때문입니다. 도함수와 나머지로 바꾸면 길이는 $s$에서 $2s$로 늘지만, 차수가 $D$인 번호는 하나 줄어듭니다. 그런 번호가 없어지면 차수의 상한이 $D - 1$로 내려갑니다. 그때 차수가 $D - 1$인 번호가 아무리 많아도 유한 개이므로 다시 하나씩 줄여 갈 수 있고, 상한은 $0$보다 내려가지 않습니다.
:::
