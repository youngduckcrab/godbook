---
title: 불 대수의 준동형과 동형
title_en: Homomorphisms and Isomorphisms of Boolean Algebras
aliases: [불 대수의 동형, 불 대수의 준동형, isomorphism of Boolean algebras, Boolean homomorphism]
kind: definition
field: logic-foundations
msc: ["06E05"]
level: undergrad
summary: 두 연산과 여원과 0, 1을 그대로 옮기는 함수를 준동형, 전단사인 준동형을 동형이라 한다. 한 연산과 여원만 지켜도 준동형이고, 전단사가 동형인 것은 순서를 양쪽으로 지키는 것과 같다.
requires: [set, set-operations, power-set, function, image-and-preimage, injective-surjective-bijective, inverse-function, function-composition, composition-preserves-injectivity-and-surjectivity, finite-set, number-of-functions, bounds-in-a-partially-ordered-set, boolean-algebra, boolean-algebra-examples, duality-in-boolean-algebras, laws-of-boolean-algebra, order-of-a-boolean-algebra]
proof: full
sources:
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "13.3절 연습문제 7번의 답, S133.xml:288–302; 13.4절 연습문제 3번의 답, S134.xml:157–171, 연습문제 9번, S134.xml:257–258"
    checked: original
    note: "13.3절 연습문제 7번의 답은 두 연산과 여원을 지키는 전단사로 동형을 정한다. 이 항목은 0과 1을 지킨다는 조건도 적고, (2)에서 그것이 나머지에서 나옴을 보인다. 13.4절 연습문제 3번의 답은 30의 약수와 {2, 3, 5}의 부분집합의 대응을 표로 적는다((4)의 (iii)). 예시 '부분집합, 열, 약수의 대응'의 부분집합과 약수의 대응이 이 표와 같은 대상이다. 연습문제 9번은 원소의 개수가 같은 두 유한집합의 멱집합이 동형임을 증명하게 한다((4)의 (ii))."
  - ref: mathlib4-relations-boolean-algebras-stirling
    loc: "Mathlib/Order/BooleanAlgebra/Basic.lean:514–519 (compl_inf, compl_le_compl_iff_le)"
    checked: original
    note: "(5)에서 쓰는 드 모르간 법칙과 여원이 순서를 뒤집는다는 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$B$와 $C$가 [[boolean-algebra|불 대수]]라 하자. 두 불 대수의 연산과 여원과 $0$, $1$을 같은 기호로 쓴다. [[function|함수]] $f : B \to C$가 **준동형**(homomorphism)인 것은 정확히 모든 $a, b \in B$에 대하여
$$
\begin{aligned}
f(a \vee b) &= f(a) \vee f(b), \\
f(a \wedge b) &= f(a) \wedge f(b), \\
f(a') &= f(a)'
\end{aligned}
$$
이고 $f(0) = 0$, $f(1) = 1$일 때이다. 준동형 $f : B \to C$가 **동형**(isomorphism)인 것은 정확히 $f : B \to C$가 [[injective-surjective-bijective|전단사]]일 때이다. 동형 $B \to C$가 있으면 $B$와 $C$가 **동형이다**라고 한다.

다음이 성립한다. 아래에서 $B$, $C$, $D$는 불 대수이고, 순서 $\le$는 [[order-of-a-boolean-algebra|불 대수의 순서]]의 것이다.

1. 항등함수 $i_B : B \to B$는 동형이다. $f : B \to C$와 $g : C \to D$가 준동형이면 $g \circ f$도 준동형이고, 둘 다 동형이면 $g \circ f$도 동형이다. $f : B \to C$가 동형이면 역함수 $f^{-1} : C \to B$도 동형이다.
2. (덜 확인해도 된다) 함수 $f : B \to C$가 모든 $a, b \in B$에서 $f(a \vee b) = f(a) \vee f(b)$와 $f(a') = f(a)'$을 만족하면 준동형이다. 모든 $a, b \in B$에서 $f(a \wedge b) = f(a) \wedge f(b)$와 $f(a') = f(a)'$을 만족해도 준동형이다.
3. (순서)
   - (i) $f : B \to C$가 준동형이면 $a \le b$인 모든 $a, b \in B$에 대하여 $f(a) \le f(b)$이다.
   - (ii) 전단사 $f : B \to C$가 동형인 것은 정확히 모든 $a, b \in B$에 대하여 "$a \le b$"와 "$f(a) \le f(b)$"가 같은 조건일 때이다.
   - (iii) $f : B \to C$가 동형이고 $T \subseteq B$, $s \in B$라 하자. $s$가 $T$의 상한인 것은 정확히 $f(s)$가 $f(T) = \{f(t) : t \in T\}$의 상한일 때이고, $s$가 $T$의 하한인 것은 정확히 $f(s)$가 $f(T)$의 하한일 때이다.
4. (보기) [[boolean-algebra-examples|불 대수의 예]]의 불 대수에 대하여 다음이 성립한다.
   - (i) $X$가 집합이고, $S \subseteq X$에 대하여 $c_S : X \to \{0, 1\}$이 $S$의 원소에서 $1$, $X - S$의 원소에서 $0$인 함수라 하자([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)). $S$에 $c_S$를 대응시키는 것은 $\mathscr{P}(X)$에서 $\{0, 1\}^X$로의 동형이고, 그 역은 $g$에 $g^{-1}(\{1\})$을 대응시키는 것이다.
   - (ii) $X$, $Y$가 집합이고 $\alpha : X \to Y$가 전단사이면, $S$에 [[image-and-preimage|상]] $\alpha(S)$를 대응시키는 것은 $\mathscr{P}(X)$에서 $\mathscr{P}(Y)$로의 동형이다.
   - (iii) $S \subseteq \{2, 3, 5\}$에 그 원소의 곱 $N_S$를 대응시키는 것은 $\mathscr{P}(\{2, 3, 5\})$에서 $\operatorname{Div}(30)$으로의 동형이다.
5. (드 모르간) $a$에 $a'$을 대응시키는 것은 $B$에서 [[duality-in-boolean-algebras|뒤집은 불 대수]] $B^{\mathrm{op}}$로의 동형이다.
:::

:::english
Let $B$ and $C$ be Boolean algebras; we use the same symbols for the operations, complements and elements $0$, $1$ of both. A function $f : B \to C$ is a **homomorphism** precisely when
$$
\begin{aligned}
f(a \vee b) &= f(a) \vee f(b), \\
f(a \wedge b) &= f(a) \wedge f(b), \\
f(a') &= f(a)'
\end{aligned}
$$
for all $a, b \in B$, and $f(0) = 0$, $f(1) = 1$. A homomorphism $f : B \to C$ is an **isomorphism** precisely when $f : B \to C$ is bijective. If there is an isomorphism $B \to C$, we say that $B$ and $C$ are **isomorphic**.

The following hold, where $B$, $C$, $D$ are Boolean algebras and $\le$ is the order of a Boolean algebra.

1. The identity function $i_B : B \to B$ is an isomorphism. If $f : B \to C$ and $g : C \to D$ are homomorphisms, so is $g \circ f$; if both are isomorphisms, so is $g \circ f$. If $f : B \to C$ is an isomorphism, so is its inverse $f^{-1} : C \to B$.
2. (fewer conditions suffice) If a function $f : B \to C$ satisfies $f(a \vee b) = f(a) \vee f(b)$ and $f(a') = f(a)'$ for all $a, b \in B$, then it is a homomorphism. It is also a homomorphism if it satisfies $f(a \wedge b) = f(a) \wedge f(b)$ and $f(a') = f(a)'$ for all $a, b \in B$.
3. (order)
   - (i) If $f : B \to C$ is a homomorphism, then $f(a) \le f(b)$ for all $a, b \in B$ with $a \le b$.
   - (ii) A bijection $f : B \to C$ is an isomorphism precisely when, for all $a, b \in B$, "$a \le b$" and "$f(a) \le f(b)$" are equivalent.
   - (iii) Let $f : B \to C$ be an isomorphism, $T \subseteq B$ and $s \in B$. Then $s$ is the supremum of $T$ precisely when $f(s)$ is the supremum of $f(T) = \{f(t) : t \in T\}$, and $s$ is the infimum of $T$ precisely when $f(s)$ is the infimum of $f(T)$.
4. (examples)
   - (i) Let $X$ be a set and, for $S \subseteq X$, let $c_S : X \to \{0, 1\}$ be the function equal to $1$ at the elements of $S$ and $0$ at the elements of $X - S$. Assigning $c_S$ to $S$ is an isomorphism from $\mathscr{P}(X)$ to $\{0, 1\}^X$, and its inverse assigns $g^{-1}(\{1\})$ to $g$.
   - (ii) If $X$, $Y$ are sets and $\alpha : X \to Y$ is a bijection, then assigning the image $\alpha(S)$ to $S$ is an isomorphism from $\mathscr{P}(X)$ to $\mathscr{P}(Y)$.
   - (iii) Assigning to $S \subseteq \{2, 3, 5\}$ the product $N_S$ of its elements is an isomorphism from $\mathscr{P}(\{2, 3, 5\})$ to $\operatorname{Div}(30)$.
5. (De Morgan) Assigning $a'$ to $a$ is an isomorphism from $B$ to the dual algebra $B^{\mathrm{op}}$.
:::

## 직관

$\{1, 2, 3\}$의 부분집합 $\{1, 3\}$을 열 $101$로 적어 봅시다. $\{1, 3\} \cup \{2\} = \{1, 2, 3\}$은 열로 $101 \vee 010 = 111$이 됩니다. 먼저 계산하고 옮겨 적으나 먼저 옮겨 적고 계산하나 결과가 같습니다. 이런 옮겨 적기가 준동형이고, 잃는 것도 모자라는 것도 없으면 동형입니다.

동형인 두 불 대수는 원소의 이름만 다릅니다. 연산과 $0$, $1$로 말할 수 있는 사실은 한쪽에서 참이면 다른 쪽에서도 참입니다. 악보를 다른 조로 옮겨 적어도 가락이 그대로인 것과 비슷합니다. 음 하나하나가 정해진 대로 바뀌고(전단사), 음 사이의 관계(연산)는 유지됩니다.

(2)와 (3)은 확인할 일을 줄여 줍니다. 조건 다섯을 다 볼 필요 없이 한 연산과 여원만 보거나, 전단사라면 순서만 보면 됩니다. (5)는 드 모르간 법칙을 한 문장으로 적은 것입니다. 여원은 $\vee$를 $\wedge$로, $0$을 $1$로 바꾸는 옮겨 적기입니다.

## 증명

:::idea
(2)는 $a \wedge b = (a' \vee b')'$과 $1 = 0 \vee 0'$으로 나머지를 되찾습니다. (3)은 상한, 하한, 최소 원소, 최대 원소가 순서만으로 정해지고 여원이 하나뿐이라는 데서 나옵니다.
:::

:::hint
(3)의 (ii)에서는 순서를 양쪽으로 지키는 전단사가 상한을 상한으로 보낸다는 것을 먼저 보이세요. 그러면 (iii)도 함께 얻습니다.
:::

:::proof
"법칙 ($k$)"는 [[laws-of-boolean-algebra|불 대수의 법칙]]의 ($k$)를 가리킨다.

**(1)의 증명.** $i_B$는 전단사이고 모든 등식의 양쪽이 같은 원소이므로 동형이다. $f$, $g$가 준동형이면 $a, b \in B$에 대하여
$$
\begin{aligned}
g(f(a \vee b)) &= g(f(a) \vee f(b)) \\
&= g(f(a)) \vee g(f(b)), \\
g(f(a \wedge b)) &= g(f(a) \wedge f(b)) \\
&= g(f(a)) \wedge g(f(b)), \\
g(f(a')) &= g(f(a)') = g(f(a))'
\end{aligned}
$$
이고 $g(f(0)) = g(0) = 0$, $g(f(1)) = g(1) = 1$이므로 [[function-composition|합성]] $g \circ f$는 준동형이다. $f$, $g$가 전단사이면 $g \circ f$도 전단사이다([[composition-preserves-injectivity-and-surjectivity|합성은 단사와 전사를 보존한다]]의 3).

$f$가 동형이라 하자. [[inverse-function|역함수]] $f^{-1}$은 전단사이다([[finite-set|유한집합과 원소의 개수]]의 (F3)). $x, y \in C$이고 $a = f^{-1}(x)$, $b = f^{-1}(y)$이면 $x = f(a)$, $y = f(b)$이다. $x \vee y = f(a \vee b)$, $x \wedge y = f(a \wedge b)$, $x' = f(a')$, $0 = f(0)$, $1 = f(1)$의 양쪽에 $f^{-1}$을 적용하면 $f^{-1}(x \vee y) = a \vee b$, $f^{-1}(x \wedge y) = a \wedge b$, $f^{-1}(x') = a'$, $f^{-1}(0) = 0$, $f^{-1}(1) = 1$이다. 따라서 $f^{-1}$은 동형이다.

**(2)의 증명.** $f$가 $\vee$와 여원을 지킨다고 하자. 법칙 (6)과 (5)에 의해 $(a' \vee b')' = (a')' \wedge (b')' = a \wedge b$이다. 이것을 $B$와 $C$에서 쓰면
$$
\begin{aligned}
f(a \wedge b) &= f\bigl((a' \vee b')'\bigr) \\
&= \bigl(f(a)' \vee f(b)'\bigr)' \\
&= f(a) \wedge f(b)
\end{aligned}
$$
이다. 또 (B5)에 의해 $f(1) = f(0 \vee 0') = f(0) \vee f(0)' = 1$이고, 법칙 (5)에 의해 $f(0) = f(1') = f(1)' = 1' = 0$이다. 따라서 $f$는 준동형이다.

$f$가 $\wedge$와 여원을 지킨다고 하자. 그러면 $f$는 불 대수 $B^{\mathrm{op}}$에서 $C^{\mathrm{op}}$로의 함수로서 $\vee$와 여원을 지키므로, 앞 문단에 의해 $B^{\mathrm{op}}$에서 $C^{\mathrm{op}}$로의 준동형이다. 곧 $f$는 $B$와 $C$의 $\wedge$, $\vee$, 여원을 지키고 $f(1) = 1$, $f(0) = 0$이다. 따라서 $f : B \to C$는 준동형이다.

**(3)의 증명.** (i) $a \le b$이면 $a \vee b = b$이므로 $f(a) \vee f(b) = f(a \vee b) = f(b)$이고 $f(a) \le f(b)$이다.

(ii)와 (iii)을 함께 보인다. 전단사 $f : B \to C$가 "모든 $a, b \in B$에 대하여 $a \le b$와 $f(a) \le f(b)$가 같은 조건이다"를 만족하면 $f$가 **순서를 양쪽으로 지킨다**고 하자.

(가) $f$가 동형이면 순서를 양쪽으로 지킨다. (i)에 의해 $a \le b$이면 $f(a) \le f(b)$이다. 역함수 $f^{-1}$도 (1)에 의해 준동형이므로 $f(a) \le f(b)$이면 (i)에 의해 $a \le b$이다.

(나) $f$가 순서를 양쪽으로 지키면, $T \subseteq B$와 $s \in B$에 대하여 $s$가 $T$의 상한인 것은 정확히 $f(s)$가 $f(T)$의 상한일 때이고, 하한도 그렇다. $C$의 원소는 모두 $f(u)$($u \in B$) 꼴이다. $u$가 $T$의 상계인 것, 곧 모든 $t \in T$에서 $t \le u$인 것은 모든 $t \in T$에서 $f(t) \le f(u)$인 것, 곧 $f(u)$가 $f(T)$의 상계인 것과 같다. 그래서 "$s$가 $T$의 상계이고 $T$의 모든 상계 $u$에 대하여 $s \le u$이다"는 "$f(s)$가 $f(T)$의 상계이고 $f(T)$의 모든 상계 $f(u)$에 대하여 $f(s) \le f(u)$이다"와 같은 조건이다. 하한에 대한 문장은, $f$가 $B^{\mathrm{op}}$에서 $C^{\mathrm{op}}$로의 함수로서도 순서를 양쪽으로 지키므로([[order-of-a-boolean-algebra|불 대수의 순서]]의 (4)의 (iii)) 상한에 대한 문장을 $B^{\mathrm{op}}$와 $C^{\mathrm{op}}$에서 쓴 것이다.

(가)와 (나)에서 (iii)을 얻고, (가)는 (ii)의 한 방향이다. 남은 방향을 보이자. $f$가 순서를 양쪽으로 지킨다고 하자. $a \vee b$는 $\{a, b\}$의 상한이고 $a \wedge b$는 하한이므로(같은 항목의 (3)) (나)에 의해 $f(a \vee b)$는 $\{f(a), f(b)\}$의 상한 $f(a) \vee f(b)$이고 $f(a \wedge b)$는 하한 $f(a) \wedge f(b)$이다. 상한과 하한은 하나뿐이기 때문이다([[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (2)). $T = \emptyset$에 (나)를 쓰면 $f(0) = \bigvee \emptyset = 0$이고 $f(1) = \bigwedge \emptyset = 1$이다. 끝으로 $f(a) \vee f(a') = f(a \vee a') = f(1) = 1$이고 $f(a) \wedge f(a') = f(a \wedge a') = f(0) = 0$이므로 법칙 (4)에 의해 $f(a') = f(a)'$이다. 따라서 $f$는 동형이다.

**(4)의 증명.** (i) 전단사라는 것과 그 역은 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (i)이다. $S, T \subseteq X$이고 $x \in X$라 하자. $c_{S \cup T}(x) = 1$인 것은 정확히 $x \in S$이거나 $x \in T$일 때, 곧 $c_S(x) \vee c_T(x) = 1$일 때이다. $c_{X - S}(x) = 1$인 것은 정확히 $c_S(x) = 0$일 때, 곧 $c_S(x)' = 1$일 때이다. 값이 $0$ 아니면 $1$이므로 $c_{S \cup T} = c_S \vee c_T$이고 $c_{X - S} = (c_S)'$이다. (2)에 의해 동형이다.

(ii) $S \subseteq X$이고 $x \in X$일 때 $\alpha$가 단사이므로 $\alpha(x) \in \alpha(S)$인 것은 정확히 $x \in S$일 때이다. 이것을 (다)라 하자. $S, T \subseteq X$이고 $\alpha(S) = \alpha(T)$이면 (다)에 의해 $S = T$이므로 이 대응은 단사이다. $U \subseteq Y$이고 $S = \{x \in X : \alpha(x) \in U\}$이면, $\alpha$가 전사이므로 $U$의 원소는 모두 $\alpha(x)$($x \in S$) 꼴이고 $\alpha(S) = U$이다. 그래서 전사이다. $Y$의 원소는 모두 $\alpha(x)$ 꼴이고, (다)에 의해 $\alpha(x) \in \alpha(S \cup T)$인 것은 정확히 $\alpha(x) \in \alpha(S)$이거나 $\alpha(x) \in \alpha(T)$일 때이며, $\alpha(x) \in \alpha(X - S)$인 것은 정확히 $\alpha(x) \notin \alpha(S)$일 때이다. 따라서 $\alpha(S \cup T) = \alpha(S) \cup \alpha(T)$이고 $\alpha(X - S) = Y - \alpha(S)$이며, (2)에 의해 동형이다.

(iii) [[boolean-algebra-examples|불 대수의 예]]의 (5)의 (i)에 의해 전단사이고, 같은 (5)의 (iii)에 의해 두 연산과 여원을 지킨다. (2)에 의해 동형이다.

**(5)의 증명.** 법칙 (5)에 의해 $(a')' = a$이므로, $a' = b'$이면 $a = b$이고 모든 $b \in B$는 $b'$의 여원이다. 그래서 이 대응은 전단사이다. 법칙 (6)에 의해 $(a \vee b)' = a' \wedge b'$이고, 오른쪽은 $B^{\mathrm{op}}$에서 $a'$과 $b'$의 $\vee$이다. 두 불 대수의 여원은 같은 함수이므로 $a'$의 여원은 어느 쪽에서나 $(a')'$이고, 여원도 지킨다. (2)에 의해 동형이다.
:::

## 예시와 반례

:::example[부분집합, 열, 약수의 대응]
$\{2, 3, 5\}$의 부분집합을, $2$, $3$, $5$가 들어 있는지를 차례로 적은 길이 $3$인 열과, 원소의 곱인 약수로 옮겨 적으면 다음과 같습니다.

| 부분집합 | 열 | 약수 |
|---|---|---|
| $\{2, 3\}$ | $110$ | $6$ |
| $\{3, 5\}$ | $011$ | $15$ |
| 합집합 $\{2, 3, 5\}$ | $111$ | $30$ |
| 교집합 $\{3\}$ | $010$ | $3$ |
| 첫째의 여집합 $\{5\}$ | $001$ | $5$ |

셋째 줄부터는 어느 열에서 계산해도 같은 줄에 이릅니다. 약수의 열에서는 $6 \vee 15 = 30$, $6 \wedge 15 = 3$, $6' = 30/6 = 5$입니다.
:::

:::example[전단사가 아닌 준동형]
$S \subseteq \{1, 2\}$에 대하여 $1 \in S$이면 $f(S) = 1$, 아니면 $f(S) = 0$으로 정합시다. $1 \in S \cup T$인 것은 $1 \in S$이거나 $1 \in T$일 때이고, $1 \in \{1, 2\} - S$인 것은 $1 \notin S$일 때이므로 (2)에 의해 $f : \mathscr{P}(\{1, 2\}) \to \{0, 1\}$은 준동형입니다. $f(\{1\}) = f(\{1, 2\}) = 1$이므로 동형은 아닙니다.
:::

:::counterexample[두 연산만 지키는 것으로는 모자랄 수 있다]
모든 $S \subseteq \{1, 2\}$에 $0$을 대응시키는 함수 $h : \mathscr{P}(\{1, 2\}) \to \{0, 1\}$은 $0 \vee 0 = 0$, $0 \wedge 0 = 0$이므로 $\vee$와 $\wedge$를 지킵니다. 그러나 $h(\emptyset') = 0$이고 $h(\emptyset)' = 0' = 1$이어서 여원을 지키지 않고, $h(1) = 0 \ne 1$입니다. 그래서 준동형이 아닙니다. (2)에서 여원을 지킨다는 조건을 뺄 수 없습니다.
:::

## 확인 질문

:::check[0과 1을 맞바꾸는 함수는 불 대수 {0, 1} 에서 자기 자신으로의 동형인가?]
아닙니다. $f(0) = 1 \ne 0$입니다. 이 함수는 $a$에 $a'$을 대응시키는 것이므로 (5)에 의해 $\{0, 1\}$에서 뒤집은 불 대수 $\{0, 1\}^{\mathrm{op}}$로의 동형입니다.
:::

:::check[원소가 하나뿐인 불 대수에서 {0, 1} 로의 준동형이 있는가?]
없습니다. 정의역에서 $0 = 1$이므로 준동형 $f$가 있으면 $0 = f(0) = f(1) = 1$이 되어야 하는데, $\{0, 1\}$에서는 $0 \ne 1$입니다.
:::
