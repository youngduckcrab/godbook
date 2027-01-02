---
title: 주어진 분포를 갖는 독립인 확률변수열
title_en: "Independent Sequences with Given Laws"
aliases: ["분포함수의 왼쪽 역함수", "분포함수로 확률변수 만들기", "독립인 확률변수열의 존재", "스코로호드의 표현", "quantile transform", "inverse transform method", "existence of independent sequences", "Skorokhod representation on the real line"]
kind: theorem
field: probability
msc: ["60A10", "60E05", "60G50"]
level: grad
summary: "분포함수 F 에 대하여 u ≤ F(x)인 가장 작은 x 를 읽는 함수를 고른 확률변수에 합성하면 분포함수가 F 인 확률변수가 된다. 조건 (L) 아래 분포함수의 열이 주어지면 그것을 분포로 갖는 독립인 확률변수열을 만들고, 분포함수의 수렴을 거의 확실한 수렴으로 바꾼다."
requires: [law-of-a-random-variable, independence-of-sigma-algebras, measure-extension-theorem, coin-tosses-and-uniform-measure, pi-lambda-theorem, pairing-of-natural-numbers, rationals-are-countable, reals-and-power-set-of-naturals]
proof: full
sources:
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "13.2.1절 Theorem 13.2.2 (p.229), Example 13.2.3 (p.230)"
    checked: original
    note: "출처는 F_X^{-1}(u) = inf{x : F(x) ≥ u} 로 두고 고른 U 에서 F_X^{-1}(U) 의 분포가 X 의 분포와 같다고 진술한다. (1)이 같은 사실이다. 출처의 증명은 'For simplicity' 로 F 가 순증가인 경우만 다룬다. 이 항목은 모든 분포함수에서 증명한다. Example 13.2.3 은 지수분포의 역함수를 구하는 예로, 확인 질문의 분포함수에서 비율이 일반인 경우이다."
  - ref: mathlib4-measure-theoretic-probability
    loc: "Probability/HasLawExists.lean:31, :45"
    checked: original
    note: "출처는 주어진 분포를 갖는 독립인 확률변수의 족(:31)과 같은 분포의 족(:45)이 있다는 것을 무한 곱측도로 얻는다. (3)은 실수 위의 분포의 열만 다루고, 동전의 열 하나를 무한히 많은 열로 나누는 다른 길로 만든다."
  - ref: guney-theory-of-statistics
    loc: "2.1절 Definition 2.6 (p.9), 2.2절 Theorem 2.8, Lemma 2.12 (p.10), Theorem 2.13 (p.11), Example 2.22 (p.13)"
    checked: original
    note: "(1)의 동치가 Lemma 2.12 이고, 모든 분포함수에서 F⁻¹(U) 의 분포함수가 F 라는 것이 Theorem 2.13 이다. 하한이 그 집합에 든다는 것을 오른쪽 연속에서 얻는 길도 같다. Theorem 2.8 의 역은 (0, 1) 위의 르베그 측도에서 분포함수가 F 인 확률변수를 만든다. Example 2.22 는 지수분포의 역함수를 구한다."
  - ref: moshayedi-lectures-on-probability-theory
    loc: "5장 2절 Proposition 2.1 의 증명 (p.130)"
    checked: original
    note: "출처는 [0, 1) 위의 이진 전개의 숫자를 자연수의 쌍과 자연수 사이의 전단사로 나누어, 독립이고 고른 확률변수의 열을 만든다. (3)의 증명이 동전의 열을 나누는 길과 같다. 출처는 이 열로 가산 상태의 마르코프 연쇄를 만든다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Probability/Laws/Quantile.lean, quantile_le_iff (122행), hasLaw_quantile (211행), MathFinLib/Probability/Laws/QuantileConvergence.lean, tendsto_quantile_of_tendsto_probabilityMeasure (94행)"
    checked: original
    note: "122행은 (1)의 동치, 211행은 (0, 1) 위의 르베그 측도에서 분위수 함수의 분포가 주어진 분포라는 것이다. 94행은 분포가 약하게 수렴할 때 극한의 분위수 함수가 연속인 높이에서 분위수가 수렴한다는 것으로, (4)의 (i)의 첫 주장이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
분포함수와 $F_X$, 분포는 [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 것이고, 독립은 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이다. 조건 (L), $\mathscr{B}([0, 1))$, 측도 $\lambda$는 [[measure-extension-theorem|집합대수의 확률을 σ-대수로 확장하기]], $[0, 1)$에서 고른 확률변수는 [[coin-tosses-and-uniform-measure|무한 번의 동전 던지기와 고른 확률변수]]의 것이다.

**분포함수의 왼쪽 역함수.** $F$가 분포함수이고 $0 < u < 1$이면, 아래 (1)에 의해 $u \le F(x)$인 실수 $x$ 가운데 가장 작은 것이 있다. 그것을 $q_F(u)$로 쓰고, $u \le 0$이거나 $u \ge 1$이면 $q_F(u) = 0$으로 둔다. 이렇게 정한 $q_F : \mathbb{R} \to \mathbb{R}$를 $F$의 **왼쪽 역함수**라 한다.

다음이 성립한다. $F$와 $F_1, F_2, \dots$는 분포함수이다.

1. (왼쪽 역함수) $0 < u < 1$이면 $u \le F(x)$인 실수 $x$ 가운데 가장 작은 것이 있다. $0 < u < 1$인 $u$와 실수 $x$에서 $q_F(u) \le x$인 것은 정확히 $u \le F(x)$일 때이다. $q_F$는 $0 < u < 1$에서 단조증가이고 $\mathscr{B}(\mathbb{R})$-가측이다. $U$가 $[0, 1)$에서 고른 확률변수이면 확률변수 $q_F(U)$의 분포함수는 $F$이다.
2. (분포함수가 정하는 확률) (L)이 성립하면, $\mathscr{B}(\mathbb{R})$ 위의 측도 $\mu$로서 $\mu(\mathbb{R}) = 1$이고 모든 실수 $x$에서 $\mu(\{t : t \le x\}) = F(x)$인 것이 정확히 하나 있다.
3. (독립인 열) (L)이 성립하고 분포함수의 열 $(F_n)$이 주어졌다고 하자. 확률공간 $([0, 1), \mathscr{B}([0, 1)), \lambda)$ 위에 독립인 확률변수열 $(X_n)$이 있어 모든 $n$에서 $X_n$의 분포함수는 $F_n$이다.
4. (분포함수의 수렴에서 거의 확실한 수렴으로) $F$가 연속인 모든 점 $x$에서 $F_n(x)$가 $F(x)$로 수렴한다고 하자.
   - (i) $0 < u < 1$이고 $q_F$가 $u$에서 연속이면 $q_{F_n}(u)$는 $q_F(u)$로 수렴한다. $0 < u < 1$에서 $q_F$가 연속이 아닌 점 $u$ 전체의 집합은 가산이다.
   - (ii) (L)이 성립하면, 확률공간 $([0, 1), \mathscr{B}([0, 1)), \lambda)$ 위에 확률변수 $X$와 확률변수열 $(X_n)$이 있어 $X$의 분포함수는 $F$, $X_n$의 분포함수는 $F_n$이고, 거의 확실히 $X_n$이 $X$로 수렴한다.
:::

:::english
Let $F, F_1, F_2, \dots$ be distribution functions. For $0 < u < 1$ let $q_F(u)$ be the smallest real $x$ with $u \le F(x)$, which exists by 1, and put $q_F(u) = 0$ for $u \le 0$ and $u \ge 1$.

1. For $0 < u < 1$ there is a smallest real $x$ with $u \le F(x)$, and $q_F(u) \le x$ if and only if $u \le F(x)$. The function $q_F$ is increasing on $0 < u < 1$ and $\mathscr{B}(\mathbb{R})$-measurable. If $U$ is uniform on $[0, 1)$, then $q_F(U)$ has distribution function $F$.
2. If (L) holds, there is exactly one measure $\mu$ on $\mathscr{B}(\mathbb{R})$ with $\mu(\mathbb{R}) = 1$ and $\mu(\{t : t \le x\}) = F(x)$ for all real $x$.
3. Let (L) hold and let a sequence $(F_n)$ of distribution functions be given. On $([0, 1), \mathscr{B}([0, 1)), \lambda)$ there is an independent sequence $(X_n)$ of random variables such that $X_n$ has distribution function $F_n$ for all $n$.
4. Suppose that $F_n(x)$ converges to $F(x)$ at every point $x$ at which $F$ is continuous. (i) If $0 < u < 1$ and $q_F$ is continuous at $u$, then $q_{F_n}(u)$ converges to $q_F(u)$. The set of $u$ with $0 < u < 1$ at which $q_F$ is not continuous is countable. (ii) If (L) holds, there are random variables $X$ and $X_n$ on $([0, 1), \mathscr{B}([0, 1)), \lambda)$ with distribution functions $F$ and $F_n$ such that $X_n$ converges to $X$ almost surely.
:::

## 직관

키가 작은 사람부터 한 줄로 세워 놓고, 줄의 어느 자리를 고르게 뽑아 그 사람의 키를 읽는다고 합시다. 이렇게 읽은 키의 분포는 원래 사람들의 키의 분포와 같습니다. 줄의 앞에서 비율 $u$만큼 간 자리에 있는 사람의 키가 $q_F(u)$입니다. 키가 같은 사람이 많으면 $q_F$는 한동안 평평하고, 아무도 없는 키의 범위가 있으면 $q_F$는 거기서 뜁니다.

그래서 고른 수 하나만 있으면 어떤 분포든 만들 수 있습니다. 독립인 열을 만들 때에는 고른 수 하나를 이진 숫자로 펼친 다음, 숫자들을 무한히 많은 묶음으로 나눕니다. 묶음마다 다시 고른 수가 하나씩 나오고, 겹치는 숫자가 없으므로 서로 독립입니다.

(4)는 같은 줄 서기를 여러 집단에서 한꺼번에 하는 것입니다. 집단의 분포가 점점 닮아 가면, 같은 비율의 자리에 선 사람의 키도 점점 닮아 갑니다.

## 증명

:::idea
$q_F(u) \le x$와 $u \le F(x)$가 같은 말이라는 것이 전부이다. 독립인 열은 동전의 열을 짝짓기 함수로 나누고 묶기 성질을 쓴다. (4)에서는 $F$가 연속인 점이 어느 구간에나 있다는 것을 써서 $q_{F_n}(u)$를 양쪽에서 막는다.
:::

:::hint
$\{x : u \le F(x)\}$의 하한을 $m$이라 하면 $m$보다 큰 모든 $s$에서 $u \le F(s)$이다. 분포함수의 정의의 마지막 조건을 $m$에서 쓰라.
:::

:::hint
단조증가인 함수가 연속이 아닌 점 $x$에서는 왼쪽 값들의 상한과 오른쪽 값들의 하한 사이에 유리수가 있다. 서로 다른 점에서는 서로 다른 유리수가 나온다.
:::

:::proof
**(1)** $0 < u < 1$이고 $M = \{x \in \mathbb{R} : u \le F(x)\}$라 하자. $\sup F = 1$이므로 $M \ne \emptyset$이고, $\inf F = 0$이므로 $F(y) < u$인 $y$가 있으며 단조증가이므로 $y$는 $M$의 하계이다. $m = \inf M$이라 하자. $s > m$이면 $x < s$인 $x \in M$이 있어 $u \le F(x) \le F(s)$이다. $F(m) = \inf\{F(s) : s > m\}$이므로 $u \le F(m)$이고 $m$은 $M$의 가장 작은 원소이다. $x \ge m$이면 $F(x) \ge F(m) \ge u$이므로 $q_F(u) \le x$인 것은 정확히 $u \le F(x)$일 때이다.

$0 < u \le v < 1$이면 $v \le F(q_F(v))$이므로 $u \le F(q_F(v))$이고 $q_F(u) \le q_F(v)$이다. 실수 $x$에서 $q_F(u) \le x$인 $u$ 전체는 $\{u : 0 < u < 1,\ u \le F(x)\}$에, $0 \le x$일 때 $\{u : u \le 0\} \cup \{u : u \ge 1\}$을 더한 보렐 집합이므로 $q_F$는 가측이다.

$U$가 고른 확률변수라 하자. $P(U = 0) = 1 - P(U > 0)$이고, $\{U = 0\} \subseteq \{U < h\}$가 모든 $0 < h \le 1$에서 성립하므로 $P(U = 0) = 0$이다. $0 \le c < 1$이면 $c < c + h \le 1$인 모든 $h$에서 $c = P(U < c) \le P(U \le c) \le P(U < c + h) = c + h$이므로 $P(U \le c) = c$이고, $c = 1$에서도 그렇다. 따라서
$$
\begin{aligned}
&P(q_F(U) \le x) \\
&\quad = P(0 < U \le F(x)) = F(x)
\end{aligned}
$$
이다.

**(2)** [[coin-tosses-and-uniform-measure|무한 번의 동전 던지기와 고른 확률변수]]의 (3)에 의해 고른 확률변수 $U$가 있고, $q_F(U)$의 분포가 조건을 만족한다. 하나뿐인 것은 $\{t : t \le x\}$ 꼴의 집합 전체가 $\mathscr{B}(\mathbb{R})$를 생성하는 π-계이기 때문이다([[pi-lambda-theorem|π-λ 정리와 유한 측도의 유일성]]의 (3)).

**(3)** $[0, 1)$ 위에서 $U(x) = x$는 고른 확률변수이다. [[coin-tosses-and-uniform-measure|무한 번의 동전 던지기와 고른 확률변수]]의 (2)에서 얻는 공정한 동전의 열을 $(d_i)$라 하자. $\pi$가 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]일 때, 자연수 $j$마다 $J_j = \{\pi(j, k) : k \in \mathbb{N}\}$으로 두면 $J_1, J_2, \dots$는 서로 겹치지 않는다. $\pi(j, k) = 2^{j-1}(2k - 1)$은 $k$와 함께 커지므로 $k$번째 항이 $d_{\pi(j, k)}$인 열은 $(d_i)$의 부분열이고, [[independence-of-sigma-algebras|σ-대수의 독립]]의 (1)에 의해 공정한 동전의 열이다. $V_j = \sum_{k=1}^{\infty} d_{\pi(j, k)} 2^{-k}$으로 두고, $V_j < 1$이면 $U_j = V_j$, $V_j = 1$이면 $U_j = 0$으로 두자. [[coin-tosses-and-uniform-measure|무한 번의 동전 던지기와 고른 확률변수]]의 (1)에 의해 $U_j$는 고르고, $V_j$는 $\sigma(d_i : i \in J_j)$-가측인 함수열의 점별 극한이므로 $U_j$도 이 σ-대수에 대하여 가측이다.

$X_j = q_{F_j}(U_j)$로 두면 (1)에 의해 분포함수는 $F_j$이고, $q_{F_j}$가 보렐 가측이므로 $X_j$도 $\sigma(d_i : i \in J_j)$-가측이다. [[independence-of-sigma-algebras|σ-대수의 독립]]의 (6)의 (iii)에 의해 모든 $r$에서 $X_1, \dots, X_r$은 독립이다. $X_j$는 $F_j$에서 식으로 정해지므로 열 $(X_j)$가 정해진다.

**(4)** 먼저 다음을 보이자. $I$가 열린구간이거나 $\mathbb{R}$이고 $G : I \to \mathbb{R}$가 단조증가이면, $G$가 연속이 아닌 점 전체의 집합 $\Delta$는 가산이다. $x \in \Delta$에서 $G$의 왼쪽 값들의 상한을 $G^-(x)$, 오른쪽 값들의 하한을 $G^+(x)$라 하면 $G^-(x) \le G(x) \le G^+(x)$이고, 둘이 같으면 $x$에서 연속이므로 $G^-(x) < G^+(x)$이다. 유리수의 열거 $(r_k)$([[rationals-are-countable|유리수는 가산이다]]의 (5))에서 $G^-(x) < r_k < G^+(x)$인 가장 작은 $k$를 $c(x)$라 하자. $x < y$가 $\Delta$의 원소이면 그 사이의 점 $t$에서 $G^+(x) \le G(t) \le G^-(y)$이므로 $r_{c(x)} < r_{c(y)}$이다. 곧 $c : \Delta \to \mathbb{N}$은 단사이고 $\Delta$는 가산이다.

따라서 $a < b$이면 $F$가 연속인 점이 $a$와 $b$ 사이에 있다. 그렇지 않다면 그 사이의 점 전체가 가산인데, $t$에 $\frac{a + b}{2} + \frac{b - a}{2} \cdot \frac{t}{1 + |t|}$를 짝짓는 함수는 $\mathbb{R}$에서 거기로의 단사이므로 $\mathbb{R}$에서 $\mathbb{N}$으로의 단사가 생긴다. [[reals-and-power-set-of-naturals|실수 전체와 자연수의 멱집합의 크기]]의 (4)에 의해 그런 단사는 없다.

(i) 둘째 문장은 위의 사실을 $q_F$에 쓴 것이다. $q_F$가 $u$에서 연속이라 하고 $x = q_F(u)$, $\varepsilon > 0$이라 하자. $F$가 연속인 점 $y$를 $x - \varepsilon < y < x$가 되게 잡으면 $q_F(u) \le y$가 거짓이므로 $F(y) < u$이다. 충분히 큰 모든 $n$에서 $F_n(y) < u$이고, (1)에 의해 $q_{F_n}(u) > y > x - \varepsilon$이다.

$q_F$가 $u$에서 연속이므로 $u < v < 1$이고 $q_F(v) < x + \varepsilon$인 $v$가 있다. $F$가 연속인 점 $w$를 $q_F(v) < w < x + \varepsilon$이 되게 잡으면 $F(w) \ge v > u$이다. 충분히 큰 모든 $n$에서 $F_n(w) > u$이고 $q_{F_n}(u) \le w < x + \varepsilon$이다. 두 결과를 합치면 수렴한다.

(ii) $[0, 1)$의 원소 $u$에서 $X(u) = q_F(u)$, $X_n(u) = q_{F_n}(u)$로 두면 (1)에 의해 분포함수가 $F$, $F_n$이다. $X_n(u)$가 $X(u)$로 수렴하지 않는 $u$는 $0$이거나 (i)의 가산집합의 원소이다. $0 \le u < 1$이고 $0 < h \le 1 - u$이면 $\lambda(\{u\}) \le \lambda([u, u + h)) = h$이므로 한 점의 측도는 $0$이고, 가산집합의 측도도 $0$이다.
:::

## 예시와 반례

:::example[치우친 걸음의 독립인 열]
$0 < p < 1$이고 $F$가 $x < -1$에서 $0$, $-1 \le x < 1$에서 $1 - p$, $1 \le x$에서 $1$이라 합시다. $0 < u \le 1 - p$이면 $q_F(u) = -1$이고 $1 - p < u < 1$이면 $q_F(u) = 1$입니다. (L)이 성립하면 (3)에서 모든 $F_n$을 이 $F$로 두어, 오른쪽으로 확률 $p$, 왼쪽으로 확률 $1 - p$로 한 걸음씩 가는 독립인 걸음의 무한열을 얻습니다. 걸음의 부분합은 직선 위의 무작위 걷기입니다.
:::

:::counterexample[왼쪽 역함수가 뛰는 점에서 수렴하지 않는 경우]
$n \ge 3$일 때 $F_n$을 값 $0$을 확률 $1/2 - 1/n$, 값 $1$을 확률 $1/2 + 1/n$으로 갖는 확률변수의 분포함수, $F$를 $0$과 $1$을 확률 $1/2$씩으로 갖는 확률변수의 분포함수라 합시다. $F_n(x)$는 모든 $x$에서 $F(x)$로 수렴합니다. 그런데 $u = 1/2$에서 $q_F(u) = 0$이고 $q_{F_n}(u) = 1$이므로 수렴하지 않습니다. $q_F$는 $1/2$에서 $0$에서 $1$로 뜁니다. 이런 점은 가산 개뿐이라서 (4)의 (ii)의 거의 확실한 수렴에는 방해가 되지 않습니다.
:::

## 확인 질문

:::check[$x \ge 0$에서 $F(x) = 1 - e^{-x}$이고 $x < 0$에서 $0$이면 $q_F(u)$는 무엇인가?]
$0 < u < 1$에서 $u \le 1 - e^{-x}$는 $x \ge -\log(1 - u)$와 같은 말이므로 $q_F(u) = -\log(1 - u)$입니다. 고른 확률변수 $U$에서 $-\log(1 - U)$는 꼬리 확률이 $P(X > t) = e^{-t}$인 확률변수입니다.
:::

:::check[(4)의 가정에서 $F$가 연속이 아닌 점을 빼는 까닭은 무엇인가?]
값이 $1/n$인 상수 확률변수의 분포함수를 $F_n$, 값이 $0$인 상수의 분포함수를 $F$라 하면 $F_n(0) = 0$인데 $F(0) = 1$입니다. 확률변수는 분명히 수렴하지만 $F$가 뛰는 점 $0$에서는 분포함수가 수렴하지 않습니다. 그 점을 빼면 모든 $x \ne 0$에서 $F_n(x)$가 $F(x)$로 갑니다.
:::
