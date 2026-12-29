---
title: 프라이만 준동형
title_en: Freiman Homomorphisms
aliases: [프라이만 s-준동형, 프라이만 동형, 프라이만 s-동형, Freiman homomorphism, Freiman isomorphism, Freiman s-homomorphism, Freiman s-isomorphism]
kind: definition
field: combinatorics
msc: ["11B30", "11B13", "11P70"]
level: undergrad
summary: 아벨군의 부분집합에서 정한 함수가 원소 s 개의 합이 같다는 관계를 보존하는 것을 s-준동형, 그 관계를 양쪽으로 보존하는 것을 s-동형이라 한다. s 가 크면 여러 겹 덧셈집합 위에 유도되는 함수도 준동형이고, 동형은 덧셈집합과 차의 집합의 크기를 보존한다.
requires: [set, subset, function, injective-surjective-bijective, inverse-function, function-composition, image-and-preimage, adding-or-removing-an-element, image-of-finite-set, finite-set, group, group-homomorphism, homomorphism-kernel-and-image, number-groups, integers-modulo-n, power-in-a-group, finite-sums-in-a-ring, sumset, iterated-sumset, additive-energy]
sources:
  - ref: green-ruzsa-freiman-theorem
    loc: "1. Introduction, Freiman s-homomorphism 과 s-isomorphism 의 정의, p. 2"
    checked: original
    note: "출처는 s ≥ 2 에서 정의하고 s-동형을 역함수도 s-준동형인 전단사로 정한다. 이 항목은 s = 1 도 허락하고, 원소 s 개의 합이 같은 것과 그 상의 합이 같은 것이 서로 같다는 조건으로 정한다. (1)의 (ii)에 의해 두 정의는 같다."
  - ref: mathlib4-additive-combinatorics
    loc: "Mathlib/Combinatorics/Additive/FreimanHom.lean:79–97 (IsAddFreimanHom, IsMulFreimanHom), 99–117 (IsAddFreimanIso, IsMulFreimanIso), 138–177 (역함수), 281–287 (차수가 1 인 경우), 331–355 (차수를 낮추는 정리)"
    checked: original
    note: "형식 정의는 열 대신 원소가 n 개인 중복집합의 곱으로 적고, 동형은 전단사이면서 두 곱의 등식이 서로 같다는 조건으로 정한다. 덧셈 표기로 읽으면 이 항목의 정의이다. (1)의 (iii)은 331–355줄의 정리와 같은 내용이다. 역함수도 준동형인 전단사가 동형이라는 것은 165줄의 정리이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$, $G'$, $G''$이 덧셈 표기로 쓰는 [[group|아벨군]]이고 $s$가 자연수라 하자. 군의 부분집합 $A$는 무한집합이어도 되고 공집합이어도 된다. 원소의 열의 합은 [[finite-sums-in-a-ring|환의 유한 합]], $A^{+k}$와 $A^{+k,-l}$은 [[iterated-sumset|여러 겹 덧셈집합]], 상 $\varphi(A)$는 [[image-and-preimage|상과 역상]]의 것이다.

**프라이만 준동형.** $A \subseteq G$이고 $\varphi : A \to G'$이 [[function|함수]]라 하자. 길이 $s$인 $A$의 원소의 모든 열 $a_1, \dots, a_s$와 $a'_1, \dots, a'_s$에 대하여
$$
\begin{gathered}
a_1 + \cdots + a_s = a'_1 + \cdots + a'_s \text{이면} \\
\varphi(a_1) + \cdots + \varphi(a_s) \\
= \varphi(a'_1) + \cdots + \varphi(a'_s)
\end{gathered}
$$
일 때 $\varphi$를 **프라이만 $s$-준동형**(Freiman $s$-homomorphism), 줄여서 $s$-준동형이라 한다.

**프라이만 동형.** 위에서 두 등식이 서로 같을 때, 곧 모든 두 열에 대하여 첫째 등식이 성립하는 것이 정확히 둘째 등식이 성립할 때이면 $\varphi$를 $A$에서 $\varphi(A)$ 위로의 **프라이만 $s$-동형**(Freiman $s$-isomorphism), 줄여서 $s$-동형이라 한다. $\varphi$는 $A$의 원소에서만 정해진 함수이고, 군 준동형의 제한일 필요가 없다.

다음이 성립한다. 아래에서 $A \subseteq G$이고 $\varphi : A \to G'$은 함수이다.

1. (기본 성질)
   - (i) $\varphi$는 언제나 $1$-준동형이다. $\varphi$가 $1$-동형인 것은 정확히 $\varphi$가 [[injective-surjective-bijective|단사]]일 때이다.
   - (ii) $\varphi$가 $s$-동형이면 $\varphi$는 단사이고, [[inverse-function|역함수]] $\varphi(A) \to A$는 $\varphi(A)$에서 $A$ 위로의 $s$-동형이다. 거꾸로 $\varphi$가 단사인 $s$-준동형이고 그 역함수가 $s$-준동형이면 $\varphi$는 $s$-동형이다.
   - (iii) $s'$이 $s' \le s$인 자연수이면, $s$-준동형은 $s'$-준동형이고 $s$-동형은 $s'$-동형이다.
   - (iv) $A_0 \subseteq A$이고 $\varphi$가 $s$-준동형($s$-동형)이면, $\varphi$를 $A_0$으로 제한한 함수도 $s$-준동형($A_0$에서 $\varphi(A_0)$ 위로의 $s$-동형)이다.
   - (v) $\varphi(A) \subseteq B \subseteq G'$이고 $\psi : B \to G''$이 함수라 하자. $\varphi$와 $\psi$가 $s$-준동형($s$-동형)이면 $\psi \circ \varphi$도 $s$-준동형($s$-동형)이다.
2. (군 준동형에서 나오는 것) $\psi : G \to G'$이 [[group-homomorphism|군 준동형]]이고 $c \in G'$이며 모든 $a \in A$에서 $\varphi(a) = \psi(a) + c$이면 $\varphi$는 $s$-준동형이다. 이 $\varphi$가 $s$-동형인 것은 정확히 $\operatorname{Ker}\psi \cap A^{+s,-s} \subseteq \{0\}$일 때이다.
3. (여러 겹 덧셈집합으로 옮기기) $k$, $l$이 $k + l \ge 1$이고 $0$ 이상인 정수이고 $m$이 자연수라 하자. $\varphi$가 $m(k + l)$-준동형이면, $A$의 원소의 모든 열 $a_1, \dots, a_k$와 $b_1, \dots, b_l$에 대하여
   $$
   \begin{aligned}
   &\varphi_{k,l}\Bigl(\sum_{i=1}^{k} a_i - \sum_{j=1}^{l} b_j\Bigr) \\
   &\quad = \sum_{i=1}^{k} \varphi(a_i) - \sum_{j=1}^{l} \varphi(b_j)
   \end{aligned}
   $$
   인 함수 $\varphi_{k,l} : A^{+k,-l} \to G'$이 정확히 하나 있다. $\varphi_{k,l}$은 $m$-준동형이고 그 상은 $\varphi(A)^{+k,-l}$이다. $\varphi$가 $m(k + l)$-동형이면 $\varphi_{k,l}$은 $m$-동형이다. 따라서 이때 $A$가 [[finite-set|유한집합]]이면 $|A^{+k,-l}| = |\varphi(A)^{+k,-l}|$이다.
4. ($2$-동형이 보존하는 것) $\varphi$가 $A$에서 $B$ 위로의 $2$-동형이라 하자. $x, y, z \in A$에 대하여 $x + y = z + z$인 것은 정확히 $\varphi(x) + \varphi(y) = \varphi(z) + \varphi(z)$일 때이다. $A$가 유한집합이면 $|A + A| = |B + B|$, $|A + (-A)| = |B + (-B)|$이고 [[additive-energy|덧셈 에너지]]에 대하여 $E_{+}(A, A) = E_{+}(B, B)$이다.
:::

:::english
Let $G$, $G'$, $G''$ be abelian groups written additively and let $s$ be a positive integer. A subset $A$ of a group may be infinite or empty. Sums of sequences of elements are as in the entry on finite sums in a ring, $A^{+k}$ and $A^{+k,-l}$ are as in the entry on iterated sumsets, and the image $\varphi(A)$ is as in the entry on images and preimages.

**Freiman homomorphisms.** Let $A \subseteq G$ and let $\varphi : A \to G'$ be a function. If for all sequences $a_1, \dots, a_s$ and $a'_1, \dots, a'_s$ of length $s$ of elements of $A$
$$
\begin{gathered}
a_1 + \cdots + a_s = a'_1 + \cdots + a'_s \text{ implies} \\
\varphi(a_1) + \cdots + \varphi(a_s) \\
= \varphi(a'_1) + \cdots + \varphi(a'_s),
\end{gathered}
$$
then $\varphi$ is called a **Freiman $s$-homomorphism**, or an $s$-homomorphism for short.

**Freiman isomorphisms.** If the two equations are equivalent, that is, if for any two such sequences the first holds exactly when the second does, then $\varphi$ is called a **Freiman $s$-isomorphism**, or an $s$-isomorphism for short, from $A$ onto $\varphi(A)$. The function $\varphi$ is defined only on $A$ and need not be the restriction of a group homomorphism.

The following hold, where $A \subseteq G$ and $\varphi : A \to G'$ is a function.

1. (Basic properties)
   - (i) $\varphi$ is always a $1$-homomorphism. It is a $1$-isomorphism exactly when it is injective.
   - (ii) If $\varphi$ is an $s$-isomorphism, then $\varphi$ is injective and the inverse function $\varphi(A) \to A$ is an $s$-isomorphism from $\varphi(A)$ onto $A$. Conversely, if $\varphi$ is an injective $s$-homomorphism whose inverse function is an $s$-homomorphism, then $\varphi$ is an $s$-isomorphism.
   - (iii) If $s'$ is a positive integer with $s' \le s$, then an $s$-homomorphism is an $s'$-homomorphism and an $s$-isomorphism is an $s'$-isomorphism.
   - (iv) If $A_0 \subseteq A$ and $\varphi$ is an $s$-homomorphism ($s$-isomorphism), then the restriction of $\varphi$ to $A_0$ is an $s$-homomorphism ($s$-isomorphism from $A_0$ onto $\varphi(A_0)$).
   - (v) Let $\varphi(A) \subseteq B \subseteq G'$ and let $\psi : B \to G''$ be a function. If $\varphi$ and $\psi$ are $s$-homomorphisms ($s$-isomorphisms), then so is $\psi \circ \varphi$.
2. (Maps coming from group homomorphisms) If $\psi : G \to G'$ is a group homomorphism, $c \in G'$ and $\varphi(a) = \psi(a) + c$ for all $a \in A$, then $\varphi$ is an $s$-homomorphism. It is an $s$-isomorphism exactly when $\operatorname{Ker}\psi \cap A^{+s,-s} \subseteq \{0\}$.
3. (Passing to iterated sumsets) Let $k$, $l$ be nonnegative integers with $k + l \ge 1$ and let $m$ be a positive integer. If $\varphi$ is an $m(k + l)$-homomorphism, then there is exactly one function $\varphi_{k,l} : A^{+k,-l} \to G'$ such that
   $$
   \begin{aligned}
   &\varphi_{k,l}\Bigl(\sum_{i=1}^{k} a_i - \sum_{j=1}^{l} b_j\Bigr) \\
   &\quad = \sum_{i=1}^{k} \varphi(a_i) - \sum_{j=1}^{l} \varphi(b_j)
   \end{aligned}
   $$
   for all sequences $a_1, \dots, a_k$ and $b_1, \dots, b_l$ of elements of $A$. The function $\varphi_{k,l}$ is an $m$-homomorphism and its image is $\varphi(A)^{+k,-l}$. If $\varphi$ is an $m(k + l)$-isomorphism, then $\varphi_{k,l}$ is an $m$-isomorphism. Hence in that case $|A^{+k,-l}| = |\varphi(A)^{+k,-l}|$ whenever $A$ is finite.
4. (What a $2$-isomorphism preserves) Let $\varphi$ be a $2$-isomorphism from $A$ onto $B$. For $x, y, z \in A$ one has $x + y = z + z$ exactly when $\varphi(x) + \varphi(y) = \varphi(z) + \varphi(z)$. If $A$ is finite, then $|A + A| = |B + B|$, $|A + (-A)| = |B + (-B)|$, and the additive energies satisfy $E_{+}(A, A) = E_{+}(B, B)$.
:::

## 직관

덧셈집합의 크기를 셀 때 원소의 이름은 중요하지 않습니다. 어떤 합과 어떤 합이 같은지만 알면 됩니다. $\{0, 1, 10, 11\}$과 평면의 네 점 $(0,0)$, $(1,0)$, $(0,1)$, $(1,1)$은 사는 곳이 다르지만, 두 원소의 합끼리 일치하는 모양이 똑같습니다. $0 + 11 = 1 + 10$은 $(0,0) + (1,1) = (1,0) + (0,1)$에 대응합니다. 이런 두 집합을 같은 것으로 보자는 것이 프라이만 동형입니다.

군 준동형은 군 전체에서 정해지고 모든 길이의 합을 존중합니다. 프라이만 준동형은 집합 $A$ 위에서만 정해지고, 길이가 $s$인 합까지만 존중합니다. $s$는 눈금의 정밀도와 같습니다. $s$가 클수록 조건이 강하고((1)의 (iii)), 더 여러 번 더하고 뺀 집합까지 충실하게 옮깁니다. (3)이 그 환율입니다. $k$번 더하고 $l$번 뺀 집합 위에서 정밀도 $m$을 얻으려면 처음에 정밀도 $m(k + l)$이 있으면 됩니다.

쓸모는 문제를 옮기는 데 있습니다. 정수의 집합은 넓게 흩어져 있을 수 있지만, 그것과 $s$-동형인 집합을 작은 유한 순환군 안에서 찾으면 푸리에 해석을 쓸 수 있습니다. 거기서 찾은 구조를 동형으로 되돌리면 정수에서의 구조가 됩니다.

## 성질의 증명

:::idea
합의 등식 양쪽에 같은 원소를 덧붙이거나 지우고, 빼는 항은 반대쪽으로 옮겨서 모두 더하기만 있는 등식으로 바꿉니다.
:::

:::hint
(1)의 (iii)에서는 길이 $s'$인 두 열에 같은 원소를 $s - s'$번씩 덧붙여 보세요.
:::

:::hint
(3)에서 $\sum a_i - \sum b_j = \sum a'_i - \sum b'_j$이면 $\sum a_i + \sum b'_j = \sum a'_i + \sum b_j$입니다. 두 변은 길이가 $k + l$인 열의 합입니다.
:::

:::proof
$A = \emptyset$이면 길이가 $1$ 이상인 $A$의 원소의 열이 없으므로 모든 주장이 자명하다($k + l \ge 1$이면 $A^{+k,-l} = \emptyset$이다). $A \ne \emptyset$이라 하자.

**(1)** (i) 길이 $1$인 열의 합은 그 원소이므로 정의에서 바로 나온다.

(iii) $c \in A$를 하나 잡고, 길이 $s'$인 두 열 $a_1, \dots, a_{s'}$과 $a'_1, \dots, a'_{s'}$의 끝에 $c$를 각각 $s - s'$번 덧붙인다. 덧붙인 두 열의 합이 같은 것은 정확히 처음 두 열의 합이 같을 때이고, $\varphi$의 값의 합도 $\varphi(c)$를 $s - s'$번 더한 것만 달라지므로 마찬가지이다. 따라서 길이 $s$에서의 조건은 길이 $s'$에서의 조건을 준다.

(ii) $\varphi$가 $s$-동형이면 (iii)에 의해 $1$-동형이고 (i)에 의해 단사이다. $B = \varphi(A)$의 원소의 열은 $\varphi(a_1), \dots, \varphi(a_s)$ 꼴로 정확히 한 가지로 쓰이고, 역함수는 $\varphi(a_i)$를 $a_i$로 보낸다. 그러므로 역함수가 $s$-동형이라는 조건은 $\varphi$가 $s$-동형이라는 조건과 같은 것이다. 거꾸로 $\varphi$와 역함수가 모두 $s$-준동형이면 두 등식 가운데 하나가 성립할 때 다른 것도 성립한다.

(iv) $A_0$의 원소의 열은 $A$의 원소의 열이다.

(v) $\varphi$의 조건을 $a_1, \dots, a_s$와 $a'_1, \dots, a'_s$에, $\psi$의 조건을 $B$의 원소의 열 $\varphi(a_1), \dots, \varphi(a_s)$와 $\varphi(a'_1), \dots, \varphi(a'_s)$에 쓴다.

**(2)** 두 열의 합의 차를 $d = \sum_{i=1}^{s} a_i - \sum_{i=1}^{s} a'_i$라 하자. $\psi$는 준동형이고 $c$는 양쪽에서 $s$번씩 더해지므로
$$
\sum_{i=1}^{s} \varphi(a_i) - \sum_{i=1}^{s} \varphi(a'_i) = \psi(d)
$$
이다([[finite-sums-in-a-ring|환의 유한 합]]의 (6), (7)). $d = 0$이면 $\psi(d) = 0$이므로 $\varphi$는 $s$-준동형이다. $\varphi$가 $s$-동형인 것은 정확히 이렇게 얻는 모든 $d$에서 $\psi(d) = 0$이면 $d = 0$일 때이다. 이렇게 얻는 $d$ 전체의 집합은 $A^{+s,-s}$이다.

**(3)** 먼저 $m \ge 1$이므로 (1)의 (iii)에 의해 $\varphi$는 $(k + l)$-준동형이다.

(함수) $x \in A^{+k,-l}$을 $x = \sum a_i - \sum b_j = \sum a'_i - \sum b'_j$로 두 가지로 썼다고 하자. 그러면 $\sum a_i + \sum b'_j = \sum a'_i + \sum b_j$이고 두 변은 길이 $k + l$인 $A$의 원소의 열의 합이다. 따라서
$$
\begin{aligned}
&\sum_{i=1}^{k} \varphi(a_i) + \sum_{j=1}^{l} \varphi(b'_j) \\
&\quad = \sum_{i=1}^{k} \varphi(a'_i) + \sum_{j=1}^{l} \varphi(b_j)
\end{aligned}
$$
이고, 옮겨 적으면 $\sum \varphi(a_i) - \sum \varphi(b_j) = \sum \varphi(a'_i) - \sum \varphi(b'_j)$이다. 곧 이 값은 $x$를 쓰는 방법에 따르지 않는다. $A^{+k,-l}$의 모든 원소는 이런 꼴로 쓰이므로 $\varphi_{k,l}$은 정확히 하나 있고, 그 상은 $\varphi(A)^{+k,-l}$이다.

($m$-준동형과 $m$-동형) $x_1, \dots, x_m$과 $x'_1, \dots, x'_m$이 $A^{+k,-l}$의 원소의 열이라 하고, $1 \le t \le m$인 $t$마다
$$
\begin{aligned}
x_t &= \sum_{i=1}^{k} a_{t,i} - \sum_{j=1}^{l} b_{t,j}, \\
x'_t &= \sum_{i=1}^{k} a'_{t,i} - \sum_{j=1}^{l} b'_{t,j}
\end{aligned}
$$
로 쓰자. $\sum_t x_t = \sum_t x'_t$인 것은 정확히
$$
\begin{aligned}
&\sum_{t=1}^{m} \Bigl(\sum_{i=1}^{k} a_{t,i} + \sum_{j=1}^{l} b'_{t,j}\Bigr) \\
&\quad = \sum_{t=1}^{m} \Bigl(\sum_{i=1}^{k} a'_{t,i} + \sum_{j=1}^{l} b_{t,j}\Bigr)
\end{aligned}
$$
일 때이다. 두 변은 길이 $m(k + l)$인 $A$의 원소의 열의 합이다. 마찬가지로 $\sum_t \varphi_{k,l}(x_t) = \sum_t \varphi_{k,l}(x'_t)$인 것은 정확히 위 식의 각 항에 $\varphi$를 씌운 등식이 성립할 때이다. $\varphi$가 $m(k + l)$-준동형이면 앞의 등식에서 뒤의 등식이 나오고, $m(k + l)$-동형이면 두 등식은 서로 같다.

(크기) $\varphi_{k,l}$이 $m$-동형이면 (1)의 (ii)에 의해 단사이다. $A$가 유한집합이면 $A^{+k,-l}$도 유한집합이고([[iterated-sumset|여러 겹 덧셈집합]]의 (1)) [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 그 상 $\varphi(A)^{+k,-l}$과 크기가 같다.

**(4)** 첫 문장은 $2$-동형의 조건을 두 열 $x, y$와 $z, z$에 쓴 것이다. $A$가 유한집합이면 (3)을 $m = 1$, $(k, l) = (2, 0)$과 $m = 1$, $(k, l) = (1, 1)$에 써서 두 크기의 등식을 얻는다. $a + b = a' + b'$인 $A$의 원소의 묶음 $(a, a', b, b')$을 $(\varphi(a), \varphi(a'), \varphi(b), \varphi(b'))$으로 보내는 함수는 $\varphi$가 단사이고 $2$-동형이므로, $B$에서 같은 조건을 만족하는 묶음 전체로의 전단사이다. 따라서 두 덧셈 에너지는 같다.
:::

## 예시와 반례

:::example[자릿수로 읽기]
$\psi : \mathbb{Z} \times \mathbb{Z} \to \mathbb{Z}$를 $\psi(x, y) = x + 10y$라 하고 $C = \{0, 1\} \times \{0, 1\}$이라 합시다. $\psi$를 $C$로 제한하면 상은 $\{0, 1, 10, 11\}$입니다. $C^{+s,-s}$는 두 성분의 절댓값이 $s$ 이하인 정수의 쌍 전체이고, $\operatorname{Ker}\psi$의 원소는 $(-10t, t)$ 꼴입니다. 그래서 (2)에 의해 $s \le 9$이면 이 제한은 $s$-동형입니다. $s = 10$이면 $(-10, 1)$이 두 집합에 모두 들어가므로 $10$-동형이 아닙니다. 실제로 $1$을 열 번 더한 것은 $10$을 한 번, $0$을 아홉 번 더한 것과 같습니다. 십진법에서 자리올림이 일어나기 전까지는 자릿수마다 따로 더해도 되는 것과 같은 현상입니다.
:::

:::example[2-동형이지만 3-동형은 아닌 것]
$A = \{0, 1, 3\}$, $B = \{0, 1, 4\}$이고 $\varphi(0) = 0$, $\varphi(1) = 1$, $\varphi(3) = 4$라 합시다. $A$의 두 원소의 합 $0, 1, 2, 3, 4, 6$과 $B$의 두 원소의 합 $0, 1, 2, 4, 5, 8$은 각각 여섯 가지가 모두 다릅니다. 그래서 $\varphi$는 $2$-동형입니다. 그러나 $1 + 1 + 1 = 3 + 0 + 0$인데 $1 + 1 + 1 \ne 4 + 0 + 0$이므로 $\varphi$는 $3$-준동형도 아닙니다.
:::

:::counterexample[전단사인 준동형이 동형은 아닐 수 있다]
$A = \{0, 1, 2\} \subseteq \mathbb{Z}$이고 $\varphi : A \to \mathbb{Z}_3$이 $\varphi(a) = [a]$라 합시다. 군 준동형을 제한한 것이므로 모든 $s$에서 $s$-준동형이고 $\mathbb{Z}_3$ 위로의 전단사입니다. 그러나 $[0] + [0] = [1] + [2]$인데 $0 + 0 \ne 1 + 2$이므로 $2$-동형이 아닙니다. 군 준동형에서는 전단사이면 역함수도 준동형이지만, 프라이만 준동형에서는 그렇지 않습니다. $|A + A| = 5$이고 $|\mathbb{Z}_3 + \mathbb{Z}_3| = 3$이어서 덧셈집합의 크기도 다릅니다.
:::

## 확인 질문

:::check[$A = \{0, 1\} \subseteq \mathbb{Z}$에서 아벨군 $G'$으로 가는 함수는 모두 $s$-준동형인가요?]
그렇습니다. 길이 $s$인 $A$의 원소의 열의 합은 그 열에 나오는 $1$의 개수입니다. 두 열의 합이 같으면 $1$의 개수와 $0$의 개수가 각각 같고, 상의 합도 같습니다. $s$-동형인지는 $w = \varphi(1) - \varphi(0)$에 달려 있습니다. $1 \le t \le s$인 모든 정수 $t$에서 $t \cdot w \ne 0$이면 $s$-동형이고, 그런 $t$ 가운데 $t \cdot w = 0$인 것이 있으면 아닙니다.
:::

:::check[$A^{+2,-2}$ 위에 $2$-동형을 얻으려면 $A$ 위의 동형은 어느 정도여야 충분한가요?]
(3)에서 $k = l = 2$, $m = 2$이므로 $8$-동형이면 충분합니다. $A^{+2,-2}$의 원소 두 개의 합이 같다는 등식은, 빼는 항을 옮기면 $A$의 원소 여덟 개의 합이 같다는 등식이 되기 때문입니다.
:::
