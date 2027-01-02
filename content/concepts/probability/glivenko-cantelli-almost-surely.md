---
title: 경험분포의 거의 확실한 고른 수렴
title_en: "Almost Sure Uniform Convergence of Empirical Distributions"
aliases: ["글리벤코–칸텔리 정리 (거의 확실한 수렴)", "경험분포함수의 거의 확실한 수렴", "Glivenko-Cantelli theorem, almost sure form", "uniform convergence of empirical distribution functions"]
kind: theorem
field: probability
msc: ["60F15", "62G30", "60E05"]
level: grad
summary: "쌍마다 독립이고 같은 분포를 갖는 확률변수열에서 경험분포함수와 분포함수의 차의 상한이 거의 확실히 0으로 간다는 것을 증명한다. 분포함수가 정해진 높이에 처음 이르는 점 유한 개에서 값과 왼쪽 극한만 견주면 모든 점에서의 차가 어림된다는 부등식과 에테마디의 강법칙을 쓴다."
requires: [probability-space, independence-of-sigma-algebras, law-of-a-random-variable, rationals-are-dense, rationals-are-countable, operations-on-measurable-functions, etemadi-strong-law, finite-sum-of-reals, limit-of-sequence, infimum-exists, number-of-elements-is-unique, indicator-function]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "2.2절 Theorem 2.17 (p.11–12)"
    checked: original
    note: "출처는 독립이고 같은 분포를 갖는 표본에서 거의 확실한 수렴을 진술하고, 분포함수가 j/k 이상이 되는 하한 점에서 값과 왼쪽 극한을 견준 뒤 강법칙을 쓴다. (3)의 증명의 길은 이것과 같다. 이 항목은 쌍마다 독립만 가정하고, 격자의 부등식을 경험분포가 아닌 단조증가 함수에 대해서도 (2)로 따로 적는다. 출처가 함께 적는 지수 꼴의 확률 부등식은 다루지 않는다."
  - ref: moshayedi-lectures-on-probability-theory
    loc: "2장 10절 Example 10.4 의 (iii) (p.64)"
    checked: original
    note: "출처는 점마다의 수렴을 강법칙으로 얻고, 고른 수렴은 Gliwenko-Cantelli 의 정리라는 이름으로 증명 없이 적는다."
  - ref: potaptchik-roy-schrittesser-de-finetti
    loc: "1절 (p.3)"
    checked: original
    note: "출처는 교환가능한 열의 경험분포의 수렴을 다룬다고 소개한다. 이 항목의 가정과 결론은 그것과 다르다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Probability/Laws/QuantileConvergence.lean, abs_sub_cdf_lt_of_quantile_grid (228행), tendstoUniformly_empiricalCDF_ae (302행)"
    checked: original
    note: "출처도 쌍마다 독립이고 같은 분포를 갖는 열에서, 분포함수가 연속이라는 가정 없이 고른 수렴을 보인다. 높이를 같은 간격으로 나눈 분위수의 점에서 빈도와 왼쪽 빈도를 견주는 부등식(228행)을 따로 두는 것도 (2)와 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
확률공간, 확률변수, 거의 확실한 수렴은 [[probability-space|확률공간과 확률변수]]의 것이고, 쌍마다 독립은 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이다. 분포함수는 [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 것이다. 단조증가인 함수 $G : \mathbb{R} \to [0, 1]$에 대하여
$$
G^-(x) = \sup\{G(s) : s < x\}
$$
로 쓴다. $G$가 단조증가이므로 $G^-(x) \le G(x)$이고, $s < x$이면 $G(s) \le G^-(x)$이다. 아래에서 $F$는 분포함수이고, $(X_n)$은 확률공간 $(\Omega, \mathcal{F}, P)$ 위의 쌍마다 독립인 확률변수열이며 모든 $n$과 실수 $x$에서 $P(X_n \le x) = F(x)$이다.

**경험분포함수.** 자연수 $n$, 실수 $x$, $\omega \in \Omega$에 대하여
$$
\begin{aligned}
&\widehat{F}_n(x)(\omega) \\
&\quad = \frac{1}{n}\,|\{i : 1 \le i \le n,\ X_i(\omega) \le x\}|
\end{aligned}
$$
라 하고, $\omega$를 정했을 때 $x$에서의 값이 $\widehat{F}_n(x)(\omega)$인 함수를 $\omega$에서의 **경험분포함수**(empirical distribution function)라 한다. 이것은 단조증가이고 값이 $[0, 1]$에 있으며, 그 $G^-(x)$에 해당하는 수는
$$
\begin{aligned}
&\widehat{F}_n^{-}(x)(\omega) \\
&\quad = \frac{1}{n}\,|\{i : 1 \le i \le n,\ X_i(\omega) < x\}|
\end{aligned}
$$
이다. 또
$$
\begin{aligned}
&D_n(\omega) \\
&\quad = \sup\bigl\{|\widehat{F}_n(x)(\omega) - F(x)| : \\
&\qquad\qquad x \in \mathbb{R}\bigr\}
\end{aligned}
$$
로 둔다.

다음이 성립한다.

1. (차의 상한은 확률변수이다) $0 \le D_n \le 1$이고, $D_n$을 정하는 상한은 $x$가 유리수만 움직일 때의 상한과 같다. $D_n$은 확률변수이다.
2. (유한 개의 점으로 어림하기) $k \ge 2$가 자연수이고 $1 \le j \le k - 1$에서
   $$
   t_j = \inf\{x \in \mathbb{R} : F(x) \ge j/k\}
   $$
   라 하자. 이 하한은 실수로 정해지고 $F^-(t_j) \le j/k \le F(t_j)$이다. $G : \mathbb{R} \to [0, 1]$가 단조증가이고 실수 $\delta$가 모든 $j$에서 $|G(t_j) - F(t_j)| \le \delta$와 $|G^-(t_j) - F^-(t_j)| \le \delta$를 만족하면, 모든 실수 $x$에서
   $$
   |G(x) - F(x)| \le \frac{1}{k} + \delta
   $$
   이다. $t_1, \dots, t_{k-1}$ 가운데 같은 것이 있어도 된다.
3. (거의 확실한 고른 수렴) $D_n$은 $0$으로 거의 확실히 수렴한다. $F$가 연속이라는 가정은 없다.
:::

:::english
For a nondecreasing $G : \mathbb{R} \to [0, 1]$ write $G^-(x) = \sup\{G(s) : s < x\}$. Let $F$ be a distribution function and let $(X_n)$ be a pairwise independent sequence of random variables with $P(X_n \le x) = F(x)$ for all $n$ and $x$. Let $\widehat{F}_n(x)$ be the proportion of $i \le n$ with $X_i \le x$ (the empirical distribution function), and let $D_n = \sup_{x \in \mathbb{R}} |\widehat{F}_n(x) - F(x)|$.

1. $0 \le D_n \le 1$, the supremum may be taken over rational $x$ only, and $D_n$ is a random variable.
2. Let $k \ge 2$ and $t_j = \inf\{x : F(x) \ge j/k\}$ for $1 \le j \le k - 1$. Each $t_j$ is a real number and $F^-(t_j) \le j/k \le F(t_j)$. If $G : \mathbb{R} \to [0, 1]$ is nondecreasing and $|G(t_j) - F(t_j)| \le \delta$, $|G^-(t_j) - F^-(t_j)| \le \delta$ for all $j$, then $|G(x) - F(x)| \le 1/k + \delta$ for every real $x$. The points $t_j$ need not be distinct.
3. $D_n \to 0$ almost surely. Continuity of $F$ is not assumed.
:::

## 직관

어떤 물건의 수명이 어떻게 퍼져 있는지 알고 싶어 하나씩 시험한다고 합시다. $n$개를 시험한 뒤 "수명이 $x$ 이하인 것의 비율"을 $x$마다 그리면 계단 모양의 그래프가 됩니다. $x$ 하나를 정하면 그 비율이 참된 확률로 간다는 것이 강법칙입니다. 이 정리는 그래프 전체가 한꺼번에 참된 그래프에 달라붙는다고 말합니다.

$x$는 가산 개가 넘으므로 점마다 확률이 $0$인 예외를 모두 모은 것도 확률이 $0$이라고 말할 수 없습니다. 그런데 두 그래프는 모두 올라가기만 합니다. 높이 $1/k, 2/k, \dots$에 처음 이르는 자리에서만 두 그래프가 가까우면, 그 사이에서도 높이의 차가 $1/k$ 남짓을 넘지 못합니다. 그래프가 한 번에 뛰어오르는 자리에서는 뛰기 직전의 높이도 따로 견주어야 합니다. 이 때문에 왼쪽 극한이 들어갑니다.

통계 강의의 [[glivenko-cantelli-theorem|글리벤코–칸텔리 정리]]는 이산 확률공간에서, $n$마다 공간이 달라도 되는 표본에 대해 확률수렴을 말합니다. 경험분포함수를 정하는 식은 [[empirical-distribution-function|그 강의의 것]]과 같습니다. 이 항목은 한 확률공간 위의 열을 놓고 거의 확실한 수렴을 말합니다.

## 증명

:::idea
단조증가인 두 함수를 견줄 때에는 유한 개의 점에서만 보면 된다. 분포함수가 높이 $j/k$에 처음 이르는 점 $t_j$를 잡으면 이웃한 두 점 사이에서 $F$는 $1/k$보다 많이 오르지 않는다. 그 점들에서의 값과 왼쪽 극한에 강법칙을 쓰고 $k$를 키운다.
:::

:::hint
$t_j \le x < t_{j+1}$이면 $F(t_j) \le F(x) \le F^-(t_{j+1})$이다. $G$에 대해서도 그렇다.
:::

:::hint
$\widehat{F}_n(t_j)$와 $\widehat{F}_n^{-}(t_j)$는 $X_i$가 $\{x : x \le t_j\}$, $\{x : x < t_j\}$에 드는 빈도이다.
:::

:::proof
$F$의 성질은 [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 것을 쓴다. 분포함수의 정의에 의해 $F$는 단조증가이고 $F(x) = \inf\{F(s) : s > x\}$이다.

**(1)** $\widehat{F}_n(x)(\omega)$와 $F(x)$는 $[0, 1]$에 있으므로 $0 \le D_n \le 1$이다. $\omega$, 실수 $x$, $\varepsilon > 0$을 정하자. $F(s) < F(x) + \varepsilon$인 $s > x$가 있다. $X_1(\omega), \dots, X_n(\omega)$ 가운데 $x$보다 큰 것이 있으면 그 최솟값과 $s$ 가운데 작은 것을, 없으면 $s$를 $s'$이라 하자. [[rationals-are-dense|유리수의 조밀성]]에 의해 $x < r < s'$인 유리수 $r$이 있다. 그 $r$에서 $\widehat{F}_n(r)(\omega) = \widehat{F}_n(x)(\omega)$이고 $F(x) \le F(r) < F(x) + \varepsilon$이므로
$$
\begin{aligned}
&|\widehat{F}_n(x)(\omega) - F(x)| \\
&\quad \le |\widehat{F}_n(r)(\omega) - F(r)| + \varepsilon
\end{aligned}
$$
이다. 따라서 유리수만 움직인 상한이 $D_n(\omega)$와 같다. $x$를 정하면 $\widehat{F}_n(x) = \frac{1}{n}\sum_{i=1}^{n} \chi_{\{X_i \le x\}}$는 확률변수이므로, [[rationals-are-countable|유리수 전체는 가산 무한 집합이다]]의 (5)로 유리수를 늘어놓고 [[operations-on-measurable-functions|가측함수의 연산과 극한]]의 (1)을 쓰면 $D_n$은 확률변수이다.

**(2)** $F$의 상한이 $1$이고 하한이 $0$이므로 $F(x) \ge j/k$인 $x$가 있고, $F(y) < j/k$인 $y$가 있다. 단조증가이므로 그런 $y$는 집합 $\{x : F(x) \ge j/k\}$의 하계이고, $t_j$는 실수이다. $s > t_j$이면 $F(s) \ge j/k$이므로 $F(t_j) = \inf\{F(s) : s > t_j\} \ge j/k$이다. $s < t_j$이면 $F(s) < j/k$이므로 $F^-(t_j) \le j/k$이다. 또 $t_1 \le \dots \le t_{k-1}$이다.

실수 $x$를 정하자. 먼저 $x < t_1$이면 $0 \le F(x) \le F^-(t_1) \le 1/k$이고
$$
\begin{aligned}
0 &\le G(x) \le G^-(t_1) \\
&\le F^-(t_1) + \delta \le \frac{1}{k} + \delta
\end{aligned}
$$
이므로 $|G(x) - F(x)| \le 1/k + \delta$이다.

$x \ge t_{k-1}$이면 $1 - 1/k \le F(t_{k-1}) \le F(x) \le 1$이고
$$
\begin{aligned}
1 &\ge G(x) \ge G(t_{k-1}) \\
&\ge F(t_{k-1}) - \delta \ge 1 - \frac{1}{k} - \delta
\end{aligned}
$$
이므로 같은 부등식이 성립한다.

남은 경우에는 $t_j \le x$인 가장 큰 $j$를 잡으면 $1 \le j \le k - 2$이고 $t_j \le x < t_{j+1}$이다. 그러면
$$
\begin{aligned}
&\frac{j}{k} \le F(t_j) \le F(x) \\
&\quad \le F^-(t_{j+1}) \le \frac{j+1}{k}, \\
&\frac{j}{k} - \delta \le G(t_j) \le G(x) \\
&\quad \le G^-(t_{j+1}) \le \frac{j+1}{k} + \delta
\end{aligned}
$$
이므로 $|G(x) - F(x)| \le 1/k + \delta$이다.

**(3)** $k \ge 2$를 정하고 $t_1, \dots, t_{k-1}$을 (2)의 점이라 하자. 모든 $X_n$의 분포함수가 $F$이므로 [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 (4)에 의해 모두 같은 분포를 갖고, 그 항목의 (3)의 (iii)에 의해 $P(X_1 < t_j) = F^-(t_j)$이다. [[etemadi-strong-law|에테마디의 강법칙]]의 (4)를 보렐 집합 $\{x : x \le t_j\}$와 $\{x : x < t_j\}$에 쓰면, $\widehat{F}_n(t_j)$는 $F(t_j)$로, $\widehat{F}_n^{-}(t_j)$는 $F^-(t_j)$로 거의 확실히 수렴한다. 이런 수렴이 $2(k-1)$개이므로 거의 확실히 모두 성립하고, 그런 점에서는
$$
\begin{aligned}
&\delta_n = \max_{1 \le j \le k-1} \max\bigl\{ \\
&\quad |\widehat{F}_n(t_j) - F(t_j)|, \\
&\quad |\widehat{F}_n^{-}(t_j) - F^-(t_j)|\bigr\}
\end{aligned}
$$
이 $0$으로 수렴한다. (2)에 의해 $D_n \le 1/k + \delta_n$이므로 그 점에서는 어떤 번호부터 $D_n \le 2/k$이다. $k$마다 확률이 $1$인 사건 위에서 이것이 성립하므로, 거의 확실히 모든 $k \ge 2$에서 성립한다. 그런 점에서 $D_n$은 $0$으로 수렴한다.
:::

## 예시와 반례

:::example[동전 던지기의 경험분포]
$F$가 $x < 0$에서 $0$, $0 \le x < 1$에서 $1/2$, $1 \le x$에서 $1$이라 합시다. 공정한 동전의 뒷면을 $0$, 앞면을 $1$로 적은 확률변수의 분포함수입니다. $n$번 가운데 뒷면의 비율이 $p$이면 경험분포함수는 $0 \le x < 1$에서 $p$이고 그 밖에서는 $F$와 같으므로 $D_n = |p - 1/2|$입니다. $n = 10$에서 뒷면이 $7$번이면 $D_{10} = 0.2$입니다. $k = 2$이면 (2)의 점은 $t_1 = 0$ 하나이고, $F^-(0) = 0$, $F(0) = 1/2$입니다.
:::

:::counterexample[왼쪽 극한을 견주지 않으면 어림이 틀릴 수 있다]
$F$가 $x < 0$에서 $0$, $0 \le x$에서 $1$이라 합시다. $k \ge 2$에서 $t_j$는 모두 $0$입니다. $G$가 $x < -1$에서 $0$, $-1 \le x$에서 $1$이면 $G(t_j) = F(t_j) = 1$이라 점 $t_j$에서의 값은 같습니다. 그러나 $x = -1/2$에서 $|G(x) - F(x)| = 1$입니다. $G^-(0) = 1$이고 $F^-(0) = 0$이므로 (2)의 가정은 $\delta \ge 1$일 때만 성립합니다.
:::

:::counterexample[모든 항이 같은 동전 하나일 때]
공정한 동전의 뒷면을 $0$, 앞면을 $1$로 적은 확률변수를 $X$라 하고 모든 $n$에서 $X_n = X$라 합시다. 뒷면의 비율은 $0$이거나 $1$이므로 모든 점과 모든 $n$에서 $D_n = 1/2$입니다. 분포가 모두 같아도 쌍마다 독립이 아니면 (3)은 성립하지 않을 수 있습니다.
:::

## 확인 질문

:::check[모든 실수 $x$에서 $\widehat{F}_n(x)$가 $F(x)$로 거의 확실히 수렴한다는 것만으로 (3)을 바로 얻지 못하는 까닭은 무엇인가?]
예외인 점의 집합이 $x$에 따라 다르고, 실수 전체에 걸쳐 모은 합집합의 확률이 $0$이라는 보장이 없습니다. 또 점마다 수렴해도 고르게 수렴한다는 결론은 따로 증명해야 합니다. (2)는 두 일을 모두 유한 개의 점으로 줄입니다.
:::

:::check[$D_n \le 1/10$이 어떤 번호부터 성립한다는 것을 보이려면 $k$를 얼마로 잡으면 되는가?]
$k = 20$이면 됩니다. 증명에서 거의 확실히 어떤 번호부터 $D_n \le 2/k = 1/10$입니다. 그 번호는 $\omega$에 따라 다릅니다.
:::
