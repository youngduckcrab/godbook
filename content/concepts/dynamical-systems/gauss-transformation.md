---
title: 가우스 변환
title_en: The Gauss Transformation
aliases: [가우스 연분수 변환, 연분수 변환, 연분수의 가우스 사상, Gauss map, Gauss transformation, continued fraction transformation, continued fraction map]
kind: theorem
field: dynamical-systems
msc: ["37A05", "11K50", "11A55"]
level: undergrad
summary: "0 과 1 사이의 무리수 x 를 1/x 의 소수 부분으로 보내는 가우스 변환이 연분수의 첫 숫자를 지우는 변환이라는 것을 증명한다. 숫자 열의 집합이 가우스 확률에 대한 영집합인 것과 그 값의 집합이 실수의 영집합인 것이 같고 덮개열이 식으로 옮겨지며, 가우스 변환은 가우스 확률을 보존한다."
requires: [gauss-measure-on-digit-sequences, probability-on-infinite-sequences, stationary-measure-on-sequences, measure-preserving-map, null-sets-for-a-set-algebra, set-algebra-probability, sum-of-nonnegative-terms-over-a-set, series-in-extended-nonnegative-reals, pairing-of-natural-numbers, strings-over-countable-alphabet-are-countable, null-set-of-reals, step-function, geometric-series, infinite-continued-fraction, continued-fraction-convergents, continued-fraction-tail, uniqueness-of-continued-fraction-expansion, rational-iff-terminating-expansion, rational-and-irrational-numbers, floor-function, dense-subsets-of-the-reals, iterates-of-a-map]
proof: full
sources:
  - ref: kocsard-ergodic-theory
    loc: "4.6절 The Gauss map, Exercise 4.10 과 Theorem 4.3 (p.20–21)"
    checked: original
    note: "출처는 0 과 1 사이의 수를 그 역수의 소수 부분으로 보내는 변환을 정의하고, 되풀이해서 0 에 이르는 것은 정확히 유리수라는 것(Exercise 4.10), 무리수 전체로 좁히면 그 집합 위로의 전사가 된다는 것과, 밀도가 1/(1 + x) 에 비례하는 보렐 확률이 보존된다는 것을 적는다. (3)이 마지막 것에 해당한다. 반례 '가우스 변환은 단사라는 추측'에서 한 점으로 가는 수가 첫 숫자마다 하나씩 있다는 것은, 출처의 증명에서 변환이 구간 (1/(n+1), 1/n) 마다 (0, 1) 로의 미분동형이라는 것과 같은 사실이다. 이 항목은 보렐 집합 전체 대신 처음 몇 숫자로 정해지는 집합에서만 확률을 정하고, 보존된다는 것을 숫자 열의 이동 사상에서 옮겨 온다. (2)의 덮개열을 바꾸는 식과 그 증명은 이 사이트에서 썼다."
  - ref: singh-zhang-hildebrand-gauss-kuzmin
    loc: "2.1절 (p.8), 2.3절 식 (2.10) (p.12)"
    checked: original
    note: "p.8 은 무리수와 무한 연분수가 하나씩 짝지어진다는 것을 인용으로 적으며 (1)의 (i)에 해당한다. (2.10)은 (1)의 (iii)의 뒷부분, 곧 연분수가 주어진 숫자들로 시작하는 수 전체가 구간이라는 것에 해당한다. 출처의 구간은 유리수도 담고, 이 항목은 무리수만 남긴다."
  - ref: sun-n-continued-fractions
    loc: "1절 Definition 1.1, 1.2 와 그 뒤의 Remark (p.2), 4절 Theorem 4.1 의 증명 (p.6), 6절 (p.13)"
    checked: original
    note: "출처의 N = 1 인 경우이다. p.2 의 Remark 가 변환이 숫자 열을 한 칸 민다는 (1)의 (ii)에 해당한다. p.6 은 불변 측도와 르베그 측도에서 측도가 0 인 집합이 같다고 적으며 (3)의 (iii)이 이것에 해당한다. p.13 의 숫자가 모두 p 인 고정점의 식에서 N = 1, p = 2 로 두면 예시 '고정점과 주기가 2 인 점'의 √2 − 1 이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
자연수의 무한 열의 공간 $\mathbb{N}^{\mathbb{N}}$, 낱말과 $\mathbb{N}^n$, $\mathbb{N}^*$, $[W]_n$, 기둥집합 $[u]$, 집합대수 $\mathcal{C}_{\mathbb{N}}$은 [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 것이고, 이동 사상 $\operatorname{shift}$는 [[stationary-measure-on-sequences|무한 열 위의 정상인 확률과 시프트]]의 것이다. 낱말 $u$의 $h_u$, 구간 $J_u = (\alpha_u, \beta_u)$, 길이 $L(u)$와 길이 확률 $\lambda_{\mathbb{N}}$, 가우스 확률 $\gamma$는 [[gauss-measure-on-digit-sequences|숫자 열 위의 가우스 확률]]의 것이다. 보측변환은 [[measure-preserving-map|보측변환]]의 것, 반복 $G^k$은 [[iterates-of-a-map|함수의 반복과 궤도]]의 것, 무한 단순 연분수의 값 $[0; a_1, a_2, \dots]$는 [[infinite-continued-fraction|무한 단순 연분수]]의 것, $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다.

영집합의 말이 둘 나온다. $\gamma$-영집합과 $\gamma$-영 덮개열은 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 것이고, $\mathbb{R}$의 영집합과 영 덮개열은 [[null-set-of-reals|ℝ 의 영집합]]의 것이다. 두 함수 $\kappa_1$, $\kappa_2$는 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 것이다.

**가우스 변환.** $0 < x < 1$인 [[rational-and-irrational-numbers|무리수]] $x$ 전체의 집합을 $X$라 하자. $x \in X$에 대하여
$$
G(x) = \frac{1}{x} - \Bigl\lfloor \frac{1}{x} \Bigr\rfloor
$$
로 정한다. 아래 (1)의 (ii)에 의해 $G(x) \in X$이다. 함수 $G : X \to X$를 **가우스 변환**(Gauss transformation, Gauss map)이라 한다. 곡면의 단위법벡터가 정하는 가우스 사상과는 다른 것이다.

**숫자 열의 값.** $a = (a_1, a_2, \dots) \in \mathbb{N}^{\mathbb{N}}$에 대하여 $0, a_1, a_2, \dots$는 무한 단순 연분수이다. 그 값을 $\theta(a) = [0; a_1, a_2, a_3, \dots]$로 쓴다. 낱말 $u = u_1 \cdots u_n$ 뒤에 열 $b$를 이은 열 $(u_1, \dots, u_n, b_1, b_2, \dots)$를 $ub$로 쓴다.

다음이 성립한다.

1. (숫자 열과 무리수)
   - (i) $\theta$는 $\mathbb{N}^{\mathbb{N}}$에서 $X$로의 전단사이다.
   - (ii) 모든 $a \in \mathbb{N}^{\mathbb{N}}$에서 $\Bigl\lfloor \dfrac{1}{\theta(a)} \Bigr\rfloor = a_1$이고 $G(\theta(a)) = \theta(\operatorname{shift}(a))$이다. 따라서 $0$ 이상인 모든 정수 $k$에서 $G^k(\theta(a)) = \theta(\operatorname{shift}^k(a))$이고, 모든 자연수 $n$에서
     $$
     a_n = \Bigl\lfloor \frac{1}{G^{n-1}(\theta(a))} \Bigr\rfloor
     $$
     이다.
   - (iii) 모든 낱말 $u$와 $b \in \mathbb{N}^{\mathbb{N}}$에서 $\theta(ub) = h_u(\theta(b))$이다. 또 $\theta([u]) = J_u \cap X$이다. 곧 열 $a$가 $u$로 시작하는 것은 정확히 $\theta(a) \in J_u$일 때이다.
2. (두 가지 영집합) $E \subseteq \mathbb{N}^{\mathbb{N}}$이라 하고, [[strings-over-countable-alphabet-are-countable|가산 알파벳 위의 기호열 전체는 가산]]의 (3)에 의해 있는 전단사 $e : \mathbb{N} \to \mathbb{N}^*$ 하나를 정해 둔다. 여기서 $e$는 이 함수의 이름이다.
   - (i) (숫자 열에서 실수로) $(A_n)$이 $E$의 $\gamma$-영 덮개열이라 하자. 자연수 $n$마다 $A_n$이 앞 $m_n$자리로 정해지는 가장 작은 $m_n \ge 0$을 잡고 $A_n = [W_n]_{m_n}$인 $W_n \subseteq \mathbb{N}^{m_n}$을 잡는다. 자연수 $m$마다 $n = \kappa_1(m)$, $u = e(\kappa_2(m))$으로 두고, $u \in W_n$이면 $c_m = \alpha_u$, $d_m = \beta_u$로, 아니면 $c_m = d_m = 0$으로 정한다. 그러면 $\bigl((c_m), (d_m)\bigr)$은 $\theta(E)$의 영 덮개열이고 그 총길이는 $(2 \ln 2) \sum_{n=1}^{\infty} \gamma(A_n)$ 이하이다.
   - (ii) (실수에서 숫자 열로) $\bigl((c_n), (d_n)\bigr)$이 $\theta(E)$의 영 덮개열이라 하자. 자연수 $n$마다 $I_n = \bigl(c_n - (1/2)^n,\ d_n\bigr)$으로 두고, $J_u \subseteq I_n$이면서 $u$보다 짧고 $u$가 그것으로 시작하는 모든 낱말 $u'$에서 $J_{u'} \not\subseteq I_n$인 낱말 $u$ 전체의 집합을 $V_n$이라 하자. 자연수 $m$마다 $n = \kappa_1(m)$, $u = e(\kappa_2(m))$으로 두고, $u \in V_n$이면 $B_m = [u]$, 아니면 $B_m = \emptyset$으로 정한다. 그러면 $(B_m)$은 $E$의 $\gamma$-영 덮개열이고
     $$
     \begin{aligned}
     &(\ln 2) \sum_{m=1}^{\infty} \gamma(B_m) \\
     &\quad \le 1 + \sum_{n=1}^{\infty} (d_n - c_n)
     \end{aligned}
     $$
     이다.
   - (iii) 따라서 $E$가 $\gamma$-영집합인 것은 정확히 $\theta(E)$가 $\mathbb{R}$의 영집합일 때이다. (i)과 (ii)의 덮개열은 주어진 덮개열과 $e$만으로 정해진다.
   - (iv) (거의 모든 수) $X$의 원소 $x$에 관한 조건 $P(x)$에 대하여, $\gamma$-거의 모든 $a$에서 $P(\theta(a))$가 성립하는 것은 정확히 다음과 같은 $\mathbb{R}$의 영집합 $N$이 있을 때이다: $0 < x < 1$이고 $x \notin N$인 모든 실수 $x$는 무리수이고 $P(x)$가 성립한다.
3. (가우스 변환은 보측변환) $\mathcal{A}_X = \{\theta(A) : A \in \mathcal{C}_{\mathbb{N}}\}$으로 두고, $A \in \mathcal{C}_{\mathbb{N}}$에서 $\gamma_X(\theta(A)) = \gamma(A)$로 정한다.
   - (i) $(X, \mathcal{A}_X, \gamma_X)$는 집합대수 확률공간이고, 모든 낱말 $u$에서 $J_u \cap X \in \mathcal{A}_X$이며
     $$
     \begin{aligned}
     &\gamma_X(J_u \cap X) \\
     &\quad = \frac{1}{\ln 2}\,\ln \frac{1 + \beta_u}{1 + \alpha_u}
     \end{aligned}
     $$
     이다.
   - (ii) $G$는 $(X, \mathcal{A}_X, \gamma_X)$의 보측변환이다.
   - (iii) $Y \subseteq X$가 $\gamma_X$-영집합인 것은 정확히 $Y$가 $\mathbb{R}$의 영집합일 때이다.
:::

:::english
The space $\mathbb{N}^{\mathbb{N}}$ of infinite sequences of natural numbers, words, $\mathbb{N}^n$, $\mathbb{N}^*$, $[W]_n$, the cylinder $[u]$ and the algebra $\mathcal{C}_{\mathbb{N}}$ are those of probabilities on the space of infinite sequences, and $\operatorname{shift}$ is that of stationary probabilities on sequences. For a word $u$, the function $h_u$, the interval $J_u = (\alpha_u, \beta_u)$, the length $L(u)$, the length probability $\lambda_{\mathbb{N}}$ and the Gauss measure $\gamma$ are those of the Gauss measure on digit sequences. Measure-preserving maps are measure-preserving maps, the iterates $G^k$ are iterates of a map, the value $[0; a_1, a_2, \dots]$ is that of an infinite simple continued fraction, and $\lfloor x \rfloor$ is the floor function.

Two notions of null set occur. $\gamma$-null sets and $\gamma$-null cover sequences are those of null sets for a set algebra probability space, and null sets of $\mathbb{R}$ and null cover sequences are those of null sets of real numbers. The functions $\kappa_1$, $\kappa_2$ are those of the pairing of natural numbers.

**The Gauss transformation.** Let $X$ be the set of all irrational numbers $x$ with $0 < x < 1$. For $x \in X$ put
$$
G(x) = \frac{1}{x} - \Bigl\lfloor \frac{1}{x} \Bigr\rfloor .
$$
By (1)(ii) below, $G(x) \in X$. The function $G : X \to X$ is called the **Gauss transformation** (or Gauss map). It is different from the Gauss map of a surface given by unit normal vectors.

**The value of a digit sequence.** For $a = (a_1, a_2, \dots) \in \mathbb{N}^{\mathbb{N}}$, the sequence $0, a_1, a_2, \dots$ is an infinite simple continued fraction. Write $\theta(a) = [0; a_1, a_2, a_3, \dots]$ for its value. For a word $u = u_1 \cdots u_n$ and a sequence $b$, write $ub$ for the sequence $(u_1, \dots, u_n, b_1, b_2, \dots)$ obtained by putting $b$ after $u$.

The following hold.

1. (Digit sequences and irrational numbers)
   - (i) $\theta$ is a bijection from $\mathbb{N}^{\mathbb{N}}$ to $X$.
   - (ii) For every $a \in \mathbb{N}^{\mathbb{N}}$, $\Bigl\lfloor \dfrac{1}{\theta(a)} \Bigr\rfloor = a_1$ and $G(\theta(a)) = \theta(\operatorname{shift}(a))$. Hence $G^k(\theta(a)) = \theta(\operatorname{shift}^k(a))$ for every integer $k \ge 0$, and for every natural number $n$
     $$
     a_n = \Bigl\lfloor \frac{1}{G^{n-1}(\theta(a))} \Bigr\rfloor .
     $$
   - (iii) For every word $u$ and $b \in \mathbb{N}^{\mathbb{N}}$, $\theta(ub) = h_u(\theta(b))$. Moreover $\theta([u]) = J_u \cap X$. That is, a sequence $a$ starts with $u$ if and only if $\theta(a) \in J_u$.
2. (The two notions of null set) Let $E \subseteq \mathbb{N}^{\mathbb{N}}$, and fix a bijection $e : \mathbb{N} \to \mathbb{N}^*$, which exists by (3) of the theorem that the strings over a countable alphabet are countable. Here $e$ is the name of this function.
   - (i) (From digit sequences to real numbers) Let $(A_n)$ be a $\gamma$-null cover sequence of $E$. For each natural number $n$ take the least $m_n \ge 0$ such that $A_n$ is determined by the first $m_n$ places, and take $W_n \subseteq \mathbb{N}^{m_n}$ with $A_n = [W_n]_{m_n}$. For each natural number $m$ let $n = \kappa_1(m)$, $u = e(\kappa_2(m))$, and put $c_m = \alpha_u$, $d_m = \beta_u$ if $u \in W_n$ and $c_m = d_m = 0$ otherwise. Then $\bigl((c_m), (d_m)\bigr)$ is a null cover sequence of $\theta(E)$ whose total length is at most $(2 \ln 2) \sum_{n=1}^{\infty} \gamma(A_n)$.
   - (ii) (From real numbers to digit sequences) Let $\bigl((c_n), (d_n)\bigr)$ be a null cover sequence of $\theta(E)$. For each natural number $n$ let $I_n = \bigl(c_n - (1/2)^n,\ d_n\bigr)$, and let $V_n$ be the set of all words $u$ such that $J_u \subseteq I_n$ and $J_{u'} \not\subseteq I_n$ for every word $u'$ shorter than $u$ with which $u$ starts. For each natural number $m$ let $n = \kappa_1(m)$, $u = e(\kappa_2(m))$, and put $B_m = [u]$ if $u \in V_n$ and $B_m = \emptyset$ otherwise. Then $(B_m)$ is a $\gamma$-null cover sequence of $E$ and
     $$
     \begin{aligned}
     &(\ln 2) \sum_{m=1}^{\infty} \gamma(B_m) \\
     &\quad \le 1 + \sum_{n=1}^{\infty} (d_n - c_n) .
     \end{aligned}
     $$
   - (iii) Hence $E$ is a $\gamma$-null set if and only if $\theta(E)$ is a null set of $\mathbb{R}$. The cover sequences in (i) and (ii) are determined by the given cover sequence and $e$ alone.
   - (iv) (Almost every number) Let $P(x)$ be a condition on elements $x$ of $X$. Then $P(\theta(a))$ holds for $\gamma$-almost every $a$ if and only if there is a null set $N$ of $\mathbb{R}$ such that every real number $x$ with $0 < x < 1$ and $x \notin N$ is irrational and satisfies $P(x)$.
3. (The Gauss transformation preserves measure) Put $\mathcal{A}_X = \{\theta(A) : A \in \mathcal{C}_{\mathbb{N}}\}$, and define $\gamma_X(\theta(A)) = \gamma(A)$ for $A \in \mathcal{C}_{\mathbb{N}}$.
   - (i) $(X, \mathcal{A}_X, \gamma_X)$ is a set algebra probability space, and for every word $u$ we have $J_u \cap X \in \mathcal{A}_X$ and
     $$
     \begin{aligned}
     &\gamma_X(J_u \cap X) \\
     &\quad = \frac{1}{\ln 2}\,\ln \frac{1 + \beta_u}{1 + \alpha_u} .
     \end{aligned}
     $$
   - (ii) $G$ is a measure-preserving map of $(X, \mathcal{A}_X, \gamma_X)$.
   - (iii) A set $Y \subseteq X$ is a $\gamma_X$-null set if and only if $Y$ is a null set of $\mathbb{R}$.
:::

## 직관

연분수를 구하는 방법은 한 가지 일의 되풀이입니다. $0$과 $1$ 사이의 수를 뒤집고, 정수 부분을 떼어 적고, 남은 소수 부분으로 다시 시작합니다. 가우스 변환 $G$는 이 한 걸음입니다. 떼어 낸 정수들이 차례로 연분수의 숫자가 되므로, 숫자 열로 보면 $G$는 맨 앞의 숫자를 지우는 이동 사상과 같습니다. 십진법에서 $10$을 곱해 소수 부분을 취하면 숫자가 한 칸씩 밀리는 것과 같은 모습입니다.

유리수에서는 이 일이 유한 번 만에 $0$에 이르러 멈춥니다. 그래서 처음부터 무리수만 남깁니다. 유리수 전체는 영집합이므로 거의 모든 수에 관한 말에서는 잃는 것이 없습니다.

숫자 열의 공간에서 얻은 "거의 모든 열"을 실수의 "거의 모든 수"로 옮기려면 두 가지 덮개를 서로 바꿀 수 있어야 합니다. 기둥집합을 구간으로 바꾸는 것은 쉽습니다. 낱말 $u$의 기둥집합은 구간 $J_u$의 무리수들과 짝을 이루기 때문입니다. 반대쪽은 조금 다릅니다. 아무렇게나 놓인 구간은 어떤 $J_u$와도 같지 않습니다. 그래서 그 구간 안에 들어가는 $J_u$ 가운데 더 짧은 낱말로 바꿀 수 없는 것들만 모읍니다. 이들은 서로 겹치지 않으므로 길이의 합이 구간의 길이를 넘지 않고, 낱말이 길어지면 $J_u$가 얼마든지 짧아지므로 구간의 안쪽 점은 모두 덮입니다. 구간의 왼쪽 끝이 무리수이면 그 점은 안쪽이 아니어서 빠질 수 있습니다. 구간을 왼쪽으로 조금 늘이는 것은 이 때문이고, 늘인 양의 합은 $1$입니다.

:::remark[왜 덮개열을 식으로 적는가]
두 영집합이 같다는 것만 필요하면 (2)의 (iii)으로 충분합니다. 가산 개의 영집합을 합칠 때에는 덮개열이 하나씩 있다는 것만으로는 모자라고, 덮개열들이 하나의 족으로 주어져야 합니다. (i)과 (ii)는 덮개열을 덮개열로 바꾸는 식이므로, 한쪽에서 족이 주어지면 다른 쪽에서도 족이 나옵니다.
:::

## 증명

:::idea
연분수의 꼬리 공식이 $\theta$와 $h_u$, $G$를 잇는다. 영집합은 기둥집합과 구간을 서로 바꾸어 옮긴다. 보측변환이라는 것은 숫자 열의 이동 사상에서 옮겨 온다.
:::

:::hint
$x = \theta(a)$이면 $\tfrac{1}{x} = [a_1; a_2, a_3, \dots]$이다. 이 수의 바닥과 소수 부분을 완전몫으로 적어 보아라.
:::

:::hint
(2)의 (ii)에서 $V_n$의 서로 다른 두 낱말은 어느 쪽도 다른 쪽으로 시작하지 않는다. 그래서 두 구간은 무리수를 공유하지 않고, 겹치는 두 열린구간은 무리수를 공유한다.
:::

:::hint
덮이는지 볼 때에는 $\theta(a)$에서 $I_n$의 두 끝까지의 거리보다 짧은 $J_{a_1 \cdots a_m}$을 잡는다.
:::

:::proof
**(1)** (i), (ii) $a \in \mathbb{N}^{\mathbb{N}}$이고 $x = \theta(a)$라 하자. [[rational-iff-terminating-expansion|유리수와 멈추는 전개]]의 (1)에 의해 $x$는 무리수이고, [[continued-fraction-tail|연분수의 꼬리와 완전몫]]의 (6)에 의해 $0 < x < 1$이고 $\frac{1}{x} = [a_1; a_2, a_3, \dots]$이다. 곧 $x \in X$이다. 연분수 $0, a_1, a_2, \dots$의 완전몫을 $r_0, r_1, \dots$로 쓰면 $\frac{1}{x} = r_1$이다. 같은 항목의 (3)에 의해 $\lfloor r_1 \rfloor = a_1$이고 $r_1 - a_1 = \frac{1}{r_2}$이다. $r_2 = [a_2; a_3, a_4, \dots]$이고 $a_2 \ge 1$이므로 (6)에 의해 $\frac{1}{r_2} = [0; a_2, a_3, \dots] = \theta(\operatorname{shift}(a))$이다. 따라서 $G(\theta(a)) = \theta(\operatorname{shift}(a))$이다.

$\theta$는 [[uniqueness-of-continued-fraction-expansion|무한 단순 연분수 표현의 유일성]]의 (2)에 의해 단사이다. $x \in X$이면 같은 (2)에 의해 값이 $x$인 무한 단순 연분수 $a_0, a_1, \dots$가 있다. 완전몫의 (3)에 의해 $a_0 = \lfloor x \rfloor = 0$이므로 $x = \theta((a_1, a_2, \dots))$이다. 그러므로 $\theta$는 $X$로의 전단사이고, $X$의 모든 원소가 $\theta(a)$ 꼴이므로 $G$의 값은 모두 $X$의 원소이다. $k$에 대한 귀납법으로 $G^k(\theta(a)) = \theta(\operatorname{shift}^k(a))$이다. $\operatorname{shift}^{n-1}(a)$의 첫 글자는 $a_n$이므로 마지막 식은 앞의 식을 $\operatorname{shift}^{n-1}(a)$에 쓴 것이다.

(iii) 낱말 $u$의 길이를 $n$이라 하자. $n = 0$이면 $h_u(t) = t$이므로 분명하다. $n \ge 1$이라 하고 연분수 $0, u_1, \dots, u_n, b_1, b_2, \dots$의 $(n+1)$번째 완전몫을 $r$이라 하자. [[continued-fraction-convergents|수렴분수와 점화식]]의 (1), (6)에 의해 이 연분수의 $n$번째까지의 $p_k$, $q_k$는 $p_k(u)$, $q_k(u)$이다. $r = [b_1; b_2, \dots] = \frac{1}{\theta(b)}$이다. 꼬리 공식(연분수의 꼬리와 완전몫의 (4))의 분자와 분모를 $r$로 나누면
$$
\begin{aligned}
\theta(ub) &= \frac{r\,p_n(u) + p_{n-1}(u)}{r\,q_n(u) + q_{n-1}(u)} \\
&= h_u(\theta(b))
\end{aligned}
$$
이다. $0 < \theta(b) < 1$이므로 숫자 열 위의 가우스 확률의 (1)의 (ii)에 의해 $\theta(ub) \in J_u$이다. 곧 $\theta([u]) \subseteq J_u \cap X$이다.

거꾸로 $\theta(a) \in J_u$이면 $a \in [u]$임을 $u$의 길이에 대한 귀납법으로 보인다. 빈 낱말이면 분명하다. $u = cv$($c$는 글자)이고 $v$에서 성립한다고 하자. $x = \theta(a)$로 두면 숫자 열 위의 가우스 확률의 (1)의 (v)에 의해
$$
\frac{1}{c + \beta_v} < x < \frac{1}{c + \alpha_v}
$$
이다. 따라서 $\alpha_v < \frac{1}{x} - c < \beta_v$이다. $0 \le \alpha_v$이고 $\beta_v \le 1$이므로 $c < \frac{1}{x} < c + 1$이고, [[floor-function|바닥 함수]]의 (1)에 의해 $c = \lfloor \frac{1}{x} \rfloor = a_1$이다. 그러면 $\theta(\operatorname{shift}(a)) = G(x) = \frac{1}{x} - c \in J_v$이다. 귀납 가정에 의해 $\operatorname{shift}(a) \in [v]$이고, $a \in [cv] = [u]$이다.

**(2)** $\pi$는 ℕ × ℕ 과 ℕ 의 전단사의 짝짓기 함수이고, $m = \pi(n, i)$이면 $\kappa_1(m) = n$, $\kappa_2(m) = i$이다.

(i) $x \in \theta(E)$이고 $M$이 자연수라 하자. $x = \theta(a)$인 $a \in E$가 있고, $n \ge M$이고 $a \in A_n$인 $n$이 있다. $a$의 처음 $m_n$글자로 된 낱말 $u$는 $W_n$의 원소이고 (1)의 (iii)에 의해 $x \in J_u \subseteq [\alpha_u, \beta_u)$이다. $u = e(i)$인 $i$를 잡고 $m = \pi(n, i)$로 두면 $x \in [c_m, d_m)$이고, ℕ × ℕ 과 ℕ 의 전단사의 (4)에 의해 $m \ge n \ge M$이다. 총길이는 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (10)의 (i)과 (7), (9)에 의해
$$
\begin{aligned}
\sum_{m=1}^{\infty} (d_m - c_m) &= \sum_{n \in \mathbb{N}} \sum_{u \in W_n} L(u) \\
&= \sum_{n=1}^{\infty} \lambda_{\mathbb{N}}(A_n)
\end{aligned}
$$
이다. 첫 등호에서는 $n$을 고정할 때 $e(i) \notin W_n$인 $i$의 항이 $0$이라는 것(같은 항목의 (3))을 썼고, 둘째 등호는 [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 (2)의 (ii)이다. 숫자 열 위의 가우스 확률의 (4)의 (ii)에 의해 이것은 $(2 \ln 2) \sum_{n=1}^{\infty} \gamma(A_n)$ 이하이고 유한하다.

(ii) $c_n - (1/2)^n < c_n \le d_n$이므로 $I_n$은 열린구간이다. 먼저 자연수 $n$마다
$$
\sum_{u \in V_n} L(u) \le d_n - c_n + \bigl(\tfrac{1}{2}\bigr)^n
$$
임을 보인다. $u$, $v$가 $V_n$의 서로 다른 원소이면 $V_n$의 정의에 의해 어느 쪽도 다른 쪽으로 시작하지 않는다. 그래서 무한 열의 공간 위의 확률의 (1)의 (iv)에 의해 $[u] \cap [v] = \emptyset$이고, $\theta$가 단사이므로 (1)의 (iii)에 의해 $J_u \cap J_v$에는 무리수가 없다. 두 열린구간의 교집합은 공집합이거나 열린구간이고, [[dense-subsets-of-the-reals|실수의 조밀한 부분집합]]의 (1), (2)에 의해 열린구간에는 무리수가 있으므로 $J_u \cap J_v = \emptyset$이다. 이때 $[\alpha_u, \beta_u)$와 $[\alpha_v, \beta_v)$도 서로소이다. 둘에 함께 드는 $y$가 있으면 $y$보다 크고 $\beta_u$, $\beta_v$보다 작은 수가 $J_u \cap J_v$의 원소이기 때문이다. $J_u \subseteq I_n$이면 $[\alpha_u, \beta_u) \subseteq [c_n - (1/2)^n, d_n)$이다. 따라서 $V_n$의 모든 유한 부분집합 $F$에서 [[step-function|계단함수와 그 적분]]의 (9)의 (ii)에 의해 $\sum_{u \in F} L(u) \le d_n - c_n + (1/2)^n$이고, 집합 위의 0 이상인 항의 합의 (2)의 (iii)에 의해 위의 부등식이 성립한다.

(i)에서처럼 더하고 [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 (5)와 [[geometric-series|등비급수]]의 (2)를 쓰면
$$
\begin{aligned}
&\sum_{m=1}^{\infty} \lambda_{\mathbb{N}}(B_m) = \sum_{n \in \mathbb{N}} \sum_{u \in V_n} L(u) \\
&\quad \le \sum_{n=1}^{\infty} (d_n - c_n) + 1 < \infty
\end{aligned}
$$
이다. 숫자 열 위의 가우스 확률의 (4)의 (ii)에 의해 $(\ln 2)\,\gamma(B_m) \le \lambda_{\mathbb{N}}(B_m)$이므로 적은 부등식이 성립한다.

$a \in E$이고 $M$이 자연수라 하자. $x = \theta(a)$에 대하여 $n \ge M$이고 $x \in [c_n, d_n)$인 $n$이 있다. $x \in I_n$이므로 $\delta = \min\{x - c_n + (1/2)^n,\ d_n - x\}$는 양수이다. $k\delta > 1$인 자연수 $k$를 잡고 $a$의 처음 $k$글자로 된 낱말을 $v$라 하자. $x \in J_v$이고 숫자 열 위의 가우스 확률의 (1)의 (iv)에 의해 $J_v$의 길이는 $\frac{1}{k^2}$ 이하이다. $\frac{1}{k^2} \le \frac{1}{k} < \delta$이므로 $J_v \subseteq I_n$이다. 그러므로 $J_u \subseteq I_n$이고 $a$가 $u$로 시작하는 낱말 $u$가 있고, 그 가운데 가장 짧은 것은 $V_n$의 원소이다. 이 $u$에 대하여 $u = e(i)$, $m = \pi(n, i)$로 두면 $a \in [u] = B_m$이고 $m \ge n \ge M$이다. 따라서 $(B_m)$은 $E$의 $\gamma$-영 덮개열이다.

(iii) (i)과 (ii)에서 나온다. $m_n$은 가장 작은 것으로 잡았고 $W_n$은 무한 열의 공간 위의 확률의 (1)의 (i)에 의해 하나뿐이다.

(iv) $E = \{a : P(\theta(a))\text{가 거짓}\}$으로 두자. $E$가 $\gamma$-영집합이면 $N = \theta(E) \cup \mathbb{Q}$는 (iii)과 ℝ 의 영집합의 (3), (5)에 의해 영집합이다. $0 < x < 1$이고 $x \notin N$이면 $x \in X$이므로 $x = \theta(a)$이고, $a \notin E$이므로 $P(x)$가 성립한다. 거꾸로 그런 $N$이 있으면 $\theta(E) \subseteq N$이므로 $\theta(E)$는 영집합이고 $E$는 $\gamma$-영집합이다.

**(3)** (i) $\theta$는 전단사이므로 $\theta(A)$는 $A$를 정하고 $\gamma_X$가 잘 정해진다. 또 $\theta$는 합집합과 차집합, 서로소인 것을 그대로 옮긴다. 그래서 $\mathcal{C}_{\mathbb{N}}$과 $\gamma$의 (SA1)–(SA3), (SP1), (SP2)([[set-algebra-probability|집합대수와 그 위의 확률]])가 $\mathcal{A}_X$와 $\gamma_X$의 것이 된다. $J_u \cap X = \theta([u])$의 확률은 $\gamma([u])$이다.

(ii) $A \in \mathcal{C}_{\mathbb{N}}$이라 하자. (1)의 (ii)에 의해 $G(\theta(a)) \in \theta(A)$인 것은 정확히 $\operatorname{shift}(a) \in A$일 때이다. 곧 $G^{-1}(\theta(A)) = \theta(\operatorname{shift}^{-1}(A))$이다. 숫자 열 위의 가우스 확률의 (3)의 (ii)에 의해 $\operatorname{shift}^{-1}(A) \in \mathcal{C}_{\mathbb{N}}$이고 그 $\gamma$의 값은 $\gamma(A)$이다.

(iii) $E = \theta^{-1}(Y)$로 두자. $\mathcal{C}_{\mathbb{N}}$의 원소로 된 집합열 $(A_n)$이 $E$의 $\gamma$-영 덮개열인 것은 정확히 $(\theta(A_n))$이 $Y$의 $\gamma_X$-영 덮개열일 때이다. 따라서 (2)의 (iii)에서 나온다.
:::

## 예시와 반례

:::example[고정점과 주기가 2 인 점]
$x = \sqrt{2} - 1$이면 $\tfrac{1}{x} = \sqrt{2} + 1$이고 그 바닥은 $2$이므로 $G(x) = \sqrt{2} - 1 = x$입니다. $x$는 $G$의 고정점이고, (1)의 (ii)에 의해 숫자가 모두 $2$입니다.

$y = \sqrt{3} - 1$이면 $\tfrac{1}{y} = \tfrac{\sqrt{3} + 1}{2}$의 바닥은 $1$이고 $G(y) = \tfrac{\sqrt{3} - 1}{2}$입니다. 이 수의 역수는 $\sqrt{3} + 1$이고 그 바닥은 $2$이므로 $G^2(y) = \sqrt{3} - 1 = y$입니다. 그래서 $y = [0; 1, 2, 1, 2, \dots]$입니다.
:::

:::example[숫자 1 이 한 번도 나오지 않는 수]
숫자에 $1$이 한 번도 나오지 않는 열 전체의 집합을 $E$라 하겠습니다. 처음 $n$개의 숫자가 모두 $2$ 이상인 열 전체의 집합 $A_n$은 $\mathcal{C}_{\mathbb{N}}$의 원소이고 $E \subseteq A_n$입니다. 길이가 $n$인 낱말 $u$에서 $q = q_n(u)$, $q' = q_{n-1}(u)$로 쓰면 $J_{u1}$의 두 끝은 $h_u\bigl(\tfrac{1}{2}\bigr)$과 $h_u(1)$이므로
$$
\frac{L(u1)}{L(u)} = \frac{q}{2q + q'} \ge \frac{1}{3}
$$
입니다. 그래서 $\lambda_{\mathbb{N}}(A_{n+1}) \le \tfrac{2}{3}\,\lambda_{\mathbb{N}}(A_n)$이고 $\lambda_{\mathbb{N}}(A_n) \le \bigl(\tfrac{2}{3}\bigr)^n$입니다. 이 값들의 합이 유한하므로 $(A_n)$은 $E$의 $\lambda_{\mathbb{N}}$-영 덮개열입니다. 두 확률의 영집합은 같으므로 $E$는 $\gamma$-영집합이고, (2)의 (iii)에 의해 $\theta(E)$는 실수의 영집합입니다. 곧 $0$과 $1$ 사이의 거의 모든 실수의 연분수에는 숫자 $1$이 나옵니다. 앞의 예시의 $\sqrt{2} - 1$은 이 영집합에 드는 수입니다.
:::

:::counterexample[가우스 변환은 단사라는 추측]
$\tfrac{1}{\sqrt{2}}$의 역수는 $\sqrt{2}$이고 그 바닥은 $1$이므로 $G\bigl(\tfrac{1}{\sqrt{2}}\bigr) = \sqrt{2} - 1$입니다. $\sqrt{2} - 1$은 고정점이므로 서로 다른 두 수가 같은 값으로 갑니다. 숫자 열로 보면 $(1, 2, 2, \dots)$와 $(2, 2, 2, \dots)$에서 첫 숫자를 지운 것입니다. 어떤 $z \in X$에도 $G$로 $z$가 되는 수가 자연수 $c$마다 하나씩, 곧 $\tfrac{1}{c + z}$로 무한히 많이 있습니다.
:::

:::counterexample[모든 구간의 무리수들이 이 집합대수에 든다는 추측]
$x_0 \in X$이면 $(0, x_0) \cap X$는 $\mathcal{A}_X$의 원소가 아닙니다. 원소라면 어떤 $n$에 대하여 처음 $n$개의 숫자만으로 드는지 안 드는지 정해집니다. $x_0$의 처음 $n$개의 숫자로 된 낱말을 $u$라 하면 $J_u$는 $x_0$을 담은 열린구간이므로, $J_u$에는 $x_0$보다 작은 무리수와 큰 무리수가 모두 있습니다. 이 둘은 처음 $n$개의 숫자가 같은데 하나는 집합에 들고 하나는 들지 않습니다. (2)의 (ii)에서 덮는 구간을 낱말의 구간들로 바꾸어야 했던 것은 이런 구간이 있기 때문입니다.
:::

## 확인 질문

:::check[$x = \theta(a)$이고 $\tfrac{1}{3} < x < \tfrac{2}{5}$이다. 처음 두 숫자는 무엇인가?]
$2$와 $1$입니다. 낱말 $21$에서 $h_u(0) = \tfrac{1}{3}$, $h_u(1) = \tfrac{2}{5}$이므로 $J_{21} = \bigl(\tfrac{1}{3}, \tfrac{2}{5}\bigr)$이고, (1)의 (iii)에 의해 $a$는 $21$로 시작합니다. 직접 해 보아도 $\tfrac{1}{x}$은 $2.5$와 $3$ 사이이므로 첫 숫자는 $2$이고, $G(x)$는 $\tfrac{1}{2}$과 $1$ 사이이므로 다음 숫자는 $1$입니다.
:::

:::check[$\gamma$-영집합마다 $\mathbb{R}$의 영집합이 짝지어진다. 유리수는 어디로 갔는가?]
$\theta$의 값은 모두 무리수이므로 유리수는 어떤 숫자 열과도 짝지어지지 않습니다. $\mathbb{Q}$는 영집합이므로 (2)의 (iv)에서는 $N$에 유리수를 모두 넣어 "영집합을 뺀 $0$과 $1$ 사이의 모든 실수"라고 말할 수 있습니다.
:::
