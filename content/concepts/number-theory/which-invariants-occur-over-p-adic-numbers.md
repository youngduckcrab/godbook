---
title: p진수 위에서 나오는 불변량
title_en: Which Invariants Occur over the p-adic Numbers
aliases: [p진 이차형식의 불변량의 실현, p진수체 위의 이차형식의 동치류의 개수, invariants realized by p-adic quadratic forms, number of equivalence classes of quadratic forms over Q_p]
kind: theorem
field: number-theory
msc: ["11E08"]
level: undergrad
summary: 차원과 행렬식의 종류와 부호를 하나씩 정했을 때 그것을 불변량으로 갖는 p진수체 위의 비퇴화 이차형식이 언제 있는지를 판정한다. 막히는 경우는 1차원에서 부호가 −1 일 때와 2차원에서 쌍곡평면의 행렬식에 부호가 −1 일 때뿐이다. 여기서 차원마다 동치가 아닌 이차형식의 개수가 나오고, 비등방인 4차원 이차형식은 동치를 빼고 하나뿐이다.
proof: full
requires: [prime-number, p-adic-numbers, dimension-over-a-field, quadratic-residue, squares-in-p-adic-numbers, squares-in-2-adic-numbers, equivalent-quadratic-forms, nondegenerate-quadratic-form, diagonalization-of-quadratic-forms, isotropic-quadratic-form, hyperbolic-plane, real-quadratic-forms-up-to-equivalence, hilbert-symbol, hilbert-symbol-for-odd-primes, hilbert-symbol-is-bilinear-and-nondegenerate, hasse-invariant, isotropy-over-p-adic-numbers-by-invariants, classification-over-p-adic-numbers]
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "7.4절 Classifying invariants over local and global fields, Theorem 7.33 과 증명, p.94–95; Corollary 7.34, p.95"
    checked: original
    note: "Theorem 7.33 은 차원이 2 이상이고 쌍곡평면이 아니면 차원과 행렬식이 같고 하세 불변량이 반대인 것이 있다는 진술이고, Corollary 7.34 는 3차원 이상에서 행렬식과 불변량을 마음대로 정할 수 있다는 진술이다. 출처의 2차원의 증명도 두 계수에 같은 수를 곱해 부호를 바꾼다. 3차원 이상에서 출처는 2차원 이차형식을 덧붙였다가 떼어 내고, 이 항목은 2차원에 계수를 하나씩 덧붙인다."
  - ref: schulze-pillot-quadratic-forms
    loc: "5.4절 Maximal lattices, Theorem 5.31, p.71–72; 7.4절, Lemma 7.30 의 증명, p.94"
    checked: original
    note: "(3)의 (iii)이다. 출처는 완비 이산 값매김환의 격자로 증명하고, 이 항목은 등방의 판정과 분류에서 얻는다. Lemma 7.30 의 증명은 이 하나뿐인 이차형식이 하나뿐인 사원수 나눗셈 대수의 노름이라고 적는다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "2.1 Classification of quadratic forms over Q in dimension 2, Proposition 6, Theorem 7, p.6–7"
    checked: original
    note: "출처는 ⟨3, 3⟩ 과 ⟨1, 1⟩ 이 유리수체에서 동치가 아니라는 것을 포함하는 명제를 보인다. 예시 '3진수의 두 변수 이차형식 일곱 종류' 의 첫 줄이 같은 두 이차형식을 ℚ₃ 에서 가린다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$p$는 [[prime-number|소수]]이다. $R$은 [[p-adic-numbers|p진수체]] $\mathbb{Q}_p$의 $0$이 아닌 원소의 종류의 대표 전체의 집합으로, [[hilbert-symbol-is-bilinear-and-nondegenerate|힐베르트 기호의 쌍선형성과 비퇴화성]]의 것이다. $p$가 홀수이면 $R = \{1, \varepsilon, p, \varepsilon p\}$($\varepsilon$은 법 $p$의 [[quadratic-residue|이차비잉여]])이고 $|R| = 4$이며, $p = 2$이면 $R = \{1, -1, 5, -5, 2, -2, 10, -10\}$이고 $|R| = 8$이다. $(a, b)_p$는 [[hilbert-symbol|힐베르트 기호]], $\mathsf{s}_p(q)$는 [[hasse-invariant|이차형식의 하세 불변량]]이다. 차원은 [[dimension-over-a-field|체 위의 차원]], 비퇴화는 [[nondegenerate-quadratic-form|비퇴화 이차형식]], 비등방은 [[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]], 동치는 [[equivalent-quadratic-forms|이차형식의 동치]]의 것이고, "제곱"은 $\mathbb{Q}_p$의 어떤 원소의 제곱이라는 뜻이다.

$n \ge 1$이고 $\delta \in \mathbb{Q}_p^{\times}$이며 $\sigma \in \{1, -1\}$이라 하자. $\mathbb{Q}_p$ 위의 $n$차원 벡터공간 위의 비퇴화 이차형식 $q$의 **불변량이 $(n, \delta, \sigma)$이다**라는 것은 정확히, $q$의 대칭행렬의 행렬식과 $\delta$의 비가 제곱이고 $\mathsf{s}_p(q) = \sigma$일 때이다. 다음이 성립한다.

1. (나오는 불변량) 불변량이 $(n, \delta, \sigma)$인 이차형식이 있는 것은 정확히 다음 두 경우가 모두 아닐 때이다.
   - (가) $n = 1$이고 $\sigma = -1$이다.
   - (나) $n = 2$이고 $-\delta$가 제곱이며 $\sigma = -1$이다.
2. (동치류의 개수) $\mathbb{Q}_p$ 위의 $n$차원의 비퇴화 이차형식의 열 $q_1, \dots, q_M$이 있어, $\mathbb{Q}_p$ 위의 모든 $n$차원의 비퇴화 이차형식이 이 가운데 정확히 하나와 동치이다. $M$은 다음과 같다.
   $$
   M =
   \begin{cases}
   |R| & (n = 1) \\
   2|R| - 1 & (n = 2) \\
   2|R| & (n \ge 3)
   \end{cases}
   $$
   곧 $p$가 홀수이면 $n = 1, 2$에서 $4$, $7$이고 $n \ge 3$에서 $8$이며, $p = 2$이면 $n = 1, 2$에서 $8$, $15$이고 $n \ge 3$에서 $16$이다.
3. (비등방인 이차형식)
   - (i) $n = 2$일 때, 불변량이 $(2, \delta, \sigma)$인 비등방 이차형식이 있는 것은 정확히 $-\delta$가 제곱이 아닐 때이다.
   - (ii) $n = 3$이면, 모든 $\delta$에 대하여 행렬식과 $\delta$의 비가 제곱인 비등방 이차형식이 있고, 그런 두 이차형식은 동치이다. 그 하세 불변량은 $-(-1, -\delta)_p$이다.
   - (iii) $n = 4$이면 비등방 이차형식이 있고, 비등방인 두 $4$차원 이차형식은 동치이다. 그 행렬식은 제곱이고 하세 불변량은 $-(-1, -1)_p$이다.
:::

:::english
Let $p$ be a prime number. Let $R$ be the set of representatives of the nonzero elements of $\mathbb{Q}_p$ up to squares: $R = \{1, \varepsilon, p, \varepsilon p\}$ with $\varepsilon$ a quadratic nonresidue modulo $p$ if $p$ is odd, so $|R| = 4$, and $R = \{1, -1, 5, -5, 2, -2, 10, -10\}$ if $p = 2$, so $|R| = 8$. Let $(a, b)_p$ be the Hilbert symbol and $\mathsf{s}_p(q)$ the Hasse invariant. "Square" means the square of an element of $\mathbb{Q}_p$.

Let $n \ge 1$, $\delta \in \mathbb{Q}_p^{\times}$ and $\sigma \in \{1, -1\}$. A nondegenerate quadratic form $q$ on an $n$-dimensional vector space over $\mathbb{Q}_p$ **has invariants $(n, \delta, \sigma)$** if the ratio of the determinant of its symmetric matrix to $\delta$ is a square and $\mathsf{s}_p(q) = \sigma$. The following hold.

1. (Which invariants occur) There is a form with invariants $(n, \delta, \sigma)$ exactly when neither of the following holds.
   - (a) $n = 1$ and $\sigma = -1$.
   - (b) $n = 2$, $-\delta$ is a square, and $\sigma = -1$.
2. (Number of classes) There is a sequence $q_1, \dots, q_M$ of nondegenerate forms of dimension $n$ over $\mathbb{Q}_p$ such that every nondegenerate form of dimension $n$ over $\mathbb{Q}_p$ is equivalent to exactly one of them. Here $M = |R|$ for $n = 1$, $M = 2|R| - 1$ for $n = 2$, and $M = 2|R|$ for $n \ge 3$. That is, $M$ is $4$, $7$ for $n = 1, 2$ and $8$ for $n \ge 3$ if $p$ is odd, and $8$, $15$ for $n = 1, 2$ and $16$ for $n \ge 3$ if $p = 2$.
3. (Anisotropic forms)
   - (i) For $n = 2$, there is an anisotropic form with invariants $(2, \delta, \sigma)$ exactly when $-\delta$ is not a square.
   - (ii) For $n = 3$ and every $\delta$, there is an anisotropic form whose determinant differs from $\delta$ by a square factor, and any two such forms are equivalent. Its Hasse invariant is $-(-1, -\delta)_p$.
   - (iii) For $n = 4$ there is an anisotropic form, and any two anisotropic forms of dimension $4$ are equivalent. The determinant is a square and the Hasse invariant is $-(-1, -1)_p$.
:::

## 직관

앞 항목에서 이차형식은 차원, 행렬식의 종류, 부호 하나로 가려졌습니다. 이제 거꾸로, 이 자료를 마음대로 적어 냈을 때 그런 이차형식이 있는지를 묻습니다. 거의 언제나 있습니다.

막히는 두 경우의 까닭은 간단합니다. 한 변수에는 짝이 없어서 곱할 기호가 없으므로 부호가 늘 $1$입니다. 두 변수에서 $-\delta$가 제곱이면 이차형식은 쌍곡평면 하나뿐이고, 그 부호는 $(1, -1)_p = 1$입니다. 그 밖의 행렬식에서는 $a$를 바꾸어 가며 $\mathsf{q}[a, a\delta]$를 만들면 부호가 $(a, -\delta)_p$이고, 힐베르트 기호가 비퇴화이므로 두 부호가 모두 나옵니다.

세 변수부터는 첫 계수를 잘 골라 나머지 두 변수의 행렬식이 막히는 값이 되지 않게 할 수 있습니다. 그래서 제한이 사라지고, 그 뒤로는 계수 $1$을 덧붙이기만 하면 됩니다.

## 증명

:::idea
(1)은 $n = 2$에서 $\mathsf{q}[a, a\delta]$를 쓰고, $n = 3$에서는 막히지 않는 두 변수에 계수 하나를, $n \ge 4$에서는 계수 $1$을 덧붙인다. (2)는 (1)과 분류 정리에서 불변량의 개수를 센 것이다. (3)은 등방의 판정이 남기는 불변량을 읽는다.
:::

:::hint
$n = 3$에서 $\mathsf{q}[a, b, c]$의 하세 불변량은 $(b, c)_p\,(a, bc)_p$입니다. $bc$의 종류를 $a\delta$의 종류로 맞추면 뒤의 인수는 이미 정해진 부호입니다.
:::

:::proof
"기호의 ($n$)", "쌍선형의 ($n$)", "하세의 ($n$)", "등방 판정의 ($n$)", "분류의 ($n$)"은 차례로 [[hilbert-symbol|힐베르트 기호]], [[hilbert-symbol-is-bilinear-and-nondegenerate|힐베르트 기호의 쌍선형성과 비퇴화성]], [[hasse-invariant|이차형식의 하세 불변량]], [[isotropy-over-p-adic-numbers-by-invariants|불변량으로 판정하는 p진수 위의 등방]], [[classification-over-p-adic-numbers|p진수 위의 이차형식의 분류]]의 번호이다. $a_i \in \mathbb{Q}_p^{\times}$이면 [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 (1)에 의해 $\mathsf{q}[a_1, \dots, a_n]$은 비퇴화이고 행렬식은 $a_1 \cdots a_n$이다.

**(1)의 증명.** (가)이면 없다. $1$차원에서 하세 불변량은 $1$이기 때문이다. (나)이면, 행렬식과 $\delta$의 비가 제곱인 $2$차원의 비퇴화 이차형식 $q$는 [[hyperbolic-plane|이차형식의 쌍곡평면]]의 (2)에 의해 $\mathsf{q}[1, -1]$과 동치이다. 기호의 (2)의 (i)에 의해 $\mathsf{s}_p(q) = (1, -1)_p = 1$이므로 역시 없다.

이제 (가)도 (나)도 아니라 하자.

$n = 1$이면 $\sigma = 1$이고 $\mathsf{q}[\delta]$를 잡는다.

$n = 2$이고 $\sigma = 1$이면 $\mathsf{q}[1, \delta]$를 잡는다. 하세 불변량은 $(1, \delta)_p = 1$이다. $n = 2$이고 $\sigma = -1$이면 $-\delta$는 제곱이 아니므로 쌍선형의 (2)에 의해 $(a, -\delta)_p = -1$인 $a \in \mathbb{Q}_p^{\times}$가 있다. $\mathsf{q}[a, a\delta]$의 행렬식은 $a^2\delta$이고, 기호의 (5)와 (1)에 의해 하세 불변량은
$$
\begin{aligned}
(a, a\delta)_p &= (a, -a^2\delta)_p \\
&= (a, -\delta)_p = -1
\end{aligned}
$$
이다.

$n = 3$이라 하자. $-a\delta$가 제곱이 아닌 $a \in \{1, p\}$가 있다. $-\delta$와 $-p\delta$가 모두 제곱이면 그 비 $p$가 제곱인데, [[squares-in-p-adic-numbers|홀수인 p 의 제곱수]]의 (2)의 (ii)와 [[squares-in-2-adic-numbers|2진수의 제곱수]]의 (2)에 의해 $p$는 제곱이 아니기 때문이다. $\tau = \sigma\,(a, a\delta)_p$라 하자. 앞의 경우를 $n = 2$, 행렬식 $a\delta$, 부호 $\tau$로 쓰면 $\mathsf{s}_p(b, c) = \tau$이고 $bc$와 $a\delta$의 비가 제곱인 $b, c \in \mathbb{Q}_p^{\times}$가 있다. $\mathsf{q}[a, b, c]$의 행렬식과 $a^2\delta$의 비는 제곱이고, 하세의 (2)에 의해
$$
\begin{aligned}
\mathsf{s}_p(a, b, c) &= \mathsf{s}_p(b, c)\,(a, bc)_p \\
&= \tau\,(a, a\delta)_p = \sigma
\end{aligned}
$$
이다.

$n \ge 4$이면 불변량이 $(3, \delta, \sigma)$인 $\mathsf{q}[a, b, c]$의 계수 뒤에 $1$을 $n - 3$개 덧붙인다. 행렬식은 그대로이고, $(x, 1)_p = 1$이므로 하세의 (1)의 (i)에 의해 하세 불변량도 그대로이다.

**(2)의 증명.** 모든 $\delta \in \mathbb{Q}_p^{\times}$는 $R$의 정확히 한 원소와 비가 제곱이다. 따라서 $n$차원의 비퇴화 이차형식마다 그 불변량이 되는 $(n, \delta, \sigma)$가 $\delta \in R$, $\sigma \in \{1, -1\}$인 것 가운데 정확히 하나 있고, 분류의 (1)에 의해 두 이차형식이 동치인 것은 정확히 이 $(\delta, \sigma)$가 같을 때이다. (1)에 의해 이차형식이 있는 $(\delta, \sigma)$마다 하나씩 뽑아 늘어놓으면 된다($R$이 유한하므로 유한 번 뽑는다). 그 개수는 $2|R|$에서 막히는 것의 개수를 뺀 것이다. 막히는 것은 $n = 1$이면 $|R|$개이다. $n = 2$이면 $-\delta$가 제곱인 $\delta \in R$이 정확히 하나, 곧 $-1$의 종류이므로 $1$개이다. $n \ge 3$이면 없다.

**(3)의 증명.** (i) 등방 판정의 (1)의 (ii)에 의해 행렬식이 $d$인 $2$차원의 비퇴화 이차형식이 비등방인 것은 정확히 $-d$가 제곱이 아닐 때이다. $-\delta$가 제곱이 아니면 (1)에 의해 두 부호에서 모두 이차형식이 있다. 비등방인 이차형식은 비퇴화이다(등방인 이차형식과 나타내는 값의 (4)). 이것은 아래에서도 쓴다.

(ii) 등방 판정의 (1)의 (iii)에 의해 행렬식과 $\delta$의 비가 제곱인 $3$차원의 비퇴화 이차형식이 비등방인 것은 정확히 하세 불변량이 $-(-1, -\delta)_p$일 때이다. (1)에 의해 그런 것이 있고, 분류의 (1)에 의해 그런 둘은 동치이다.

(iii) 등방 판정의 (1)의 (iv)에 의해 $4$차원의 비퇴화 이차형식이 비등방인 것은 정확히 불변량이 $(4, 1, -(-1, -1)_p)$일 때이다. (1)과 분류의 (1)을 쓴다.
:::

## 예시와 반례

:::example[3진수의 두 변수 이차형식 일곱 종류]
$p = 3$이면 $-1$이 이차비잉여이므로 $R = \{1, -1, 3, -3\}$으로 둘 수 있습니다. $2$차원의 비퇴화 이차형식은 다음 일곱 가운데 정확히 하나와 동치입니다.

| 행렬식의 종류 | 하세 불변량 $1$ | 하세 불변량 $-1$ |
|---|---|---|
| $1$ | $\mathsf{q}[1, 1]$ | $\mathsf{q}[3, 3]$ |
| $-1$ | $\mathsf{q}[1, -1]$ | 없음 |
| $3$ | $\mathsf{q}[1, 3]$ | $\mathsf{q}[-1, -3]$ |
| $-3$ | $\mathsf{q}[1, -3]$ | $\mathsf{q}[-1, 3]$ |

[[hilbert-symbol-for-odd-primes|홀수인 소수의 힐베르트 기호]]의 (3)에 의해 $(3, 3)_3$, $(-1, -3)_3$, $(-1, 3)_3$은 모두 $-1$입니다.
:::

:::example[비등방인 네 변수 이차형식에 수를 곱하기]
$q$가 $\mathbb{Q}_p$ 위의 비등방인 $4$차원 이차형식이고 $c \in \mathbb{Q}_p^{\times}$이면 $cq$도 비등방입니다. (3)의 (iii)에 의해 $q$와 $cq$는 동치입니다. 예컨대 $\mathbb{Q}_2$에서 $\mathsf{q}[1, 1, 1, 1]$, $\mathsf{q}[2, 2, 2, 2]$, $\mathsf{q}[-1, -1, -1, -1]$은 서로 동치입니다.
:::

:::counterexample[실수체에서 동치류의 개수]
$\mathbb{R}$에서는 (2)의 식이 맞지 않습니다. [[real-quadratic-forms-up-to-equivalence|실수체 위의 이차형식의 분류]]에 의해 $n$차원의 비퇴화 이차형식은 음의 관성지수 $0, 1, \dots, n$으로 가려지므로 $n + 1$종류이고, $n$이 커지면 끝없이 늘어납니다. $R = \{1, -1\}$에서 $2|R| = 4$이므로 $n = 4$에서 이미 $5$종류가 되어 어긋납니다.
:::

:::counterexample[행렬식이 −1 이고 부호가 −1 인 두 변수]
$\mathbb{Q}_2$에서 $c$를 바꾸어 가며 $\mathsf{q}[c, -c]$를 만들어도 하세 불변량은 $(c, -c)_2 = 1$입니다. (1)의 (나) 때문에 행렬식이 $-1$이고 하세 불변량이 $-1$인 두 변수의 이차형식은 없습니다. 세 변수에서는 있습니다. $\mathsf{q}[1, 1, -1]$의 부호는 $1$이고, $\mathsf{q}[-1, -1, -1]$은 행렬식이 $-1$이고 부호가 $(-1, -1)_2^3 = -1$입니다.
:::

## 확인 질문

:::check[$p = 2$일 때 비등방인 이차형식은 차원마다 동치를 빼고 몇 개인가?]
$1$차원에서는 모두 비등방이므로 $8$개입니다. $2$차원에서는 (3)의 (i)에 의해 $-\delta$가 제곱이 아닌 일곱 종류에서 부호가 둘씩이므로 $14$개입니다. $3$차원에서는 행렬식의 종류마다 하나씩 $8$개, $4$차원에서는 $1$개입니다.
:::

:::check[$n = 3$의 증명에서 $a$를 아무렇게나 잡으면 무엇이 깨지는가?]
$-a\delta$가 제곱이면 나머지 두 변수의 행렬식 $a\delta$가 (나)의 경우에 걸려 부호 $\tau = -1$을 얻을 수 없습니다. 예컨대 $\delta = -1$, $a = 1$이면 $\mathsf{q}[1, b, c]$에서 $bc$의 종류가 $-1$이므로 $\mathsf{q}[b, c]$는 쌍곡평면이고, 하세 불변량은 늘 $1$입니다.
:::
