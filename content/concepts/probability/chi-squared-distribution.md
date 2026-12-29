---
title: 카이제곱분포
title_en: The Chi-Squared Distribution
aliases: [χ² 분포, 카이제곱밀도, 자유도, "표준정규 통계량의 제곱합", chi-squared distribution, chi-square distribution, degrees of freedom, sum of squares of standard normal variables]
kind: theorem
field: probability
msc: ["60E05", "62E15"]
level: undergrad
summary: "모양이 k/2 이고 비율이 1/2 인 감마밀도로 자유도 k 인 카이제곱분포를 정하고 적률을 계산한다. 독립인 표준정규 통계량 k 개의 제곱합이 이 분포를 따른다는 것과 자유도가 더해진다는 것을 보인다. 표준정규 표본을 정규직교 기저의 좌표로 나누면 묶음마다의 제곱합이 서로 독립이고 자유도가 묶음의 크기인 카이제곱분포를 따른다."
requires: [probability-density-on-an-open-set, expectation-with-respect-to-a-density, density-of-a-statistic, independence-and-samples-with-densities, integral-on-an-open-set, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, gamma-and-beta-densities, normal-distribution, gamma-function, gamma-of-one-half, standard-inner-product, norm-in-inner-product-space, orthonormal-basis]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "2.3절, Example 2.21 (p.12); 4.2절 Main Theorems and Proofs, Theorem 4.13 의 5번 (p.27); 4.3절 Worked Examples, Example 4.16 (p.28), Example 4.18 (p.29); 7.2절, Theorem 7.12 의 증명 (p.57); 16.1절, Definition 16.4 의 1번 (p.131)"
    checked: original
    note: "출처 Definition 16.4 는 표준정규 표본의 제곱합으로 카이제곱분포를 정의하고, 그것이 모양 k/2, 비율 1/2 인 감마분포이며 평균이 k, 분산이 2k 라고 적는다. 이 항목은 감마밀도로 정의하고 제곱합이 그 밀도를 가진다는 것을 (3)에서 증명한다. (4)의 덧셈과 2λΣX_i 의 분포는 Example 4.16 이 적은 것이다. 자유도 2 의 카이제곱분포가 비율 1/2 인 지수분포라는 것은 Example 4.18 에도 나오며, 예시 '평면에서 원점까지의 거리'와 같은 대상이다. Example 2.21(p.12)은 표준정규 통계량의 제곱의 밀도를 분포함수로 구하고, (2)를 표준정규밀도에 쓴 것과 같은 결과이다. Theorem 7.12 의 증명(p.57)은 k 가 3 이상일 때 1/χ²_k 의 기댓값이 1/(k − 2) 라는 것을 쓰며, (1)에서 지수를 −1 로 둔 값이다."
  - ref: statproofbook
    loc: "Definition: Chi-squared distribution (D/chi2); Proof: chi2-gam, chi2-pdf, chi2-momraw"
    checked: original
    note: "출처 D/chi2 는 독립인 표준정규 확률변수의 제곱합으로 정의한다. chi2-pdf 는 제곱합의 밀도를 k 차원 구 껍질의 부피로 구하고, 이 항목의 (3)은 한 개의 제곱의 밀도와 감마밀도의 덧셈으로 구한다. chi2-momraw 는 거듭제곱의 기댓값을 지수가 −k/2 보다 클 때 계산한다. (1)은 그 밖의 지수에서 값이 ∞ 라는 것을 함께 적는다."
  - ref: kolesar-eco517-lecture-notes
    loc: "1강 2.3절 (p.6–7), 5.2절의 Chi-squared (p.14)"
    checked: original
    note: "2.3절은 X² 의 밀도를 X 의 밀도로 적고 X 가 표준정규인 경우를 계산한다. (2)와 같은 결과이다. 5.2절은 카이제곱분포를 독립인 표준정규 확률변수의 제곱합으로 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
감마밀도 $\gamma_{a,\lambda}$와 되돌림 조건은 [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 것이고, $N(0, 1)$, $N(\mu, \sigma^2)$를 따른다는 것과 $\varphi(x)$, $\varphi^{(n)}$은 [[normal-distribution|정규분포]]의 것이다. 밀도는 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 것이고, 기댓값과 분산은 [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 것이며, 통계량의 밀도는 [[density-of-a-statistic|연속인 통계량의 밀도]]의 것이다. 밀도의 뜻으로 독립과 $(T_1, \dots, T_r)$는 [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 것이고, 뺄 수 있는 집합은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이다. $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]]을 주고, 정규직교 기저는 [[orthonormal-basis|정규직교 기저]]의 것이다. $k$, $n$, $k_1, \dots, k_r$는 자연수이고, $U$는 유클리드 공간의 공집합이 아닌 열린집합이며, $p$는 $U$ 위의 밀도이다.

**카이제곱분포.** 연속인 $T : U \to (0, \infty)$가 $\gamma_{k/2,1/2}$, 곧 $y$에서의 값이
$$
\frac{1}{2^{k/2}\,\Gamma(k/2)}\,y^{k/2-1}e^{-y/2}
$$
인 함수를 밀도로 가질 때, $T$가 ($p$에 관해) **자유도**(degrees of freedom)가 $k$인 **카이제곱분포**(chi-squared distribution) $\chi^2_k$를 **따른다**고 한다. $\chi^2_k$는 늘 자유도를 아래에 붙여 쓰고, 지시함수 $\chi_A$와는 다른 기호이다. $T$가 $U$에서 뺄 수 있는 집합 $N$ 밖에서만 정해진 연속인 사상 $U - N \to (0, \infty)$이면 이 말을 밀도 $p|_{U-N}$에 관한 것으로 읽는다.

다음이 성립한다.

1. (적률과 작은 자유도) $T$가 $\chi^2_k$를 따른다고 하자. $\mathbb{E}_p(T) = k$이고 $\operatorname{Var}_p(T) = 2k$이다. 실수 $c$에 대하여 $k/2 + c > 0$이면
   $$
   \mathbb{E}_p(T^c) = \frac{2^c\,\Gamma(k/2 + c)}{\Gamma(k/2)}
   $$
   이고 그렇지 않으면 $\mathbb{E}_p(T^c) = \infty$이다. 특히 $\mathbb{E}_p(1/T)$는 $k \ge 3$이면 $1/(k-2)$이고, $k = 1$이거나 $k = 2$이면 $\infty$이다. $\chi^2_1$의 밀도는 $y$에서 $(2\pi y)^{-1/2}e^{-y/2}$이고, $\chi^2_2$의 밀도는 비율이 $1/2$인 지수밀도이다.
2. (짝함수인 밀도와 제곱) $f$가 $\mathbb{R}$ 위의 밀도이고 연속이며 모든 $x$에서 $f(-x) = f(x)$라 하자. 그러면 $g(y) = f(\sqrt{y})/\sqrt{y}$로 정한 $g : (0, \infty) \to \mathbb{R}$는, $\mathbb{R} - \{0\}$ 위의 밀도 $f|_{\mathbb{R}-\{0\}}$에 관해 $x$를 $x^2$으로 보내는 통계량 $\mathbb{R} - \{0\} \to (0, \infty)$의 밀도이다.
3. (제곱합) $Z : U \to \mathbb{R}^k$가 $\varphi^{(k)}$을 밀도로 가지고 되돌림 조건을 만족하면, $\{Z = 0\}$은 $U$에서 뺄 수 있는 집합이고 $\lVert Z \rVert^2 = Z_1^2 + \cdots + Z_k^2$은 그 밖에서 $\chi^2_k$를 따른다. 따라서 $X_1, \dots, X_k : U \to \mathbb{R}$가 밀도의 뜻으로 독립이고 $X_i$가 $N(\mu_i, \sigma_i^2)$를 따르며 $(X_1, \dots, X_k)$가 되돌림 조건을 만족하면
   $$
   \sum_{i=1}^{k} \Bigl(\frac{X_i - \mu_i}{\sigma_i}\Bigr)^2
   $$
   은 모든 $X_i$가 $\mu_i$와 같은 점들을 뺀 곳에서 $\chi^2_k$를 따른다.
4. (자유도의 덧셈과 척도)
   - (i) $T_1, \dots, T_r : U \to (0, \infty)$가 밀도의 뜻으로 독립이고 $T_i$가 $\chi^2_{k_i}$를 따르며 $(T_1, \dots, T_r)$가 되돌림 조건을 만족하면, $T_1 + \cdots + T_r$는 $\chi^2_{k_1+\cdots+k_r}$를 따른다.
   - (ii) $T : U \to (0, \infty)$가 $\gamma_{k/2,\lambda}$를 밀도로 가지면 $2\lambda T$는 $\chi^2_k$를 따른다. 특히 지수밀도 $\gamma_{1,\lambda}$에서 뽑은 크기 $n$인 표본에서 $2\lambda(X_1 + \cdots + X_n)$은 $\chi^2_{2n}$을 따른다.
5. (직교하는 묶음의 제곱합) $Z : U \to \mathbb{R}^n$이 $\varphi^{(n)}$을 밀도로 가지고 되돌림 조건을 만족하며 $u_1, \dots, u_n$이 $\mathbb{R}^n$의 정규직교 기저라 하자. $r$가 자연수이고 정수 $j_0, \dots, j_r$가 $0 \le j_0 < j_1 < \cdots < j_r = n$을 만족한다고 하고, $1 \le i \le r$에 대하여
   $$
   Y_i = \sum_{j=j_{i-1}+1}^{j_i} \langle Z, u_j \rangle^2
   $$
   으로 두자. $N$을 $Y_i = 0$인 $i$가 있는 점 전체의 집합이라 하면, $N$은 $U$에서 뺄 수 있는 집합이고 $U - N$ 위에서 다음이 성립한다.
   - (i) $Y_i$는 $\chi^2_{j_i - j_{i-1}}$을 따른다.
   - (ii) $j_0 = 0$이면 $Y_1, \dots, Y_r$는 밀도의 뜻으로 독립이다. $j_0 \ge 1$이면 $(\langle Z, u_1 \rangle, \dots, \langle Z, u_{j_0} \rangle)$, $Y_1, \dots, Y_r$의 $r + 1$개가 밀도의 뜻으로 독립이고, 첫째는 $\varphi^{(j_0)}$을 밀도로 가진다.
   - (iii) $r = 1$이면
     $$
     \begin{aligned}
     Y_1 &= \lVert Z \rVert^2 - \sum_{j=1}^{j_0} \langle Z, u_j \rangle^2 \\
     &= \Bigl\lVert Z - \sum_{j=1}^{j_0} \langle Z, u_j \rangle u_j \Bigr\rVert^2
     \end{aligned}
     $$
     이다($j_0 = 0$이면 합은 $0$이다).
:::

:::english
The gamma density $\gamma_{a,\lambda}$ and the pull-back condition are those of the entry on gamma and beta densities; following $N(0, 1)$ or $N(\mu, \sigma^2)$, $\varphi(x)$ and $\varphi^{(n)}$ are those of the entry on the normal distribution. Densities are those of the entry on probability densities on an open set, expectations and variances those of the entry on expectation with respect to a density, and the density of a statistic that of the entry on the density of a continuous statistic. Independence with densities and $(T_1, \dots, T_r)$ are those of the entry on independence with densities, and negligible relatively closed subsets those of the entry on the integral on an open set. $\mathbb{R}^n$ carries the standard inner product and its norm, and orthonormal bases are those of their entry. Here $k$, $n$, $k_1, \dots, k_r$ are positive integers, $U$ is a nonempty open subset of a Euclidean space, and $p$ is a density on $U$.

**Chi-squared distributions.** When a continuous $T : U \to (0, \infty)$ has density $\gamma_{k/2,1/2}$, that is, the function whose value at $y$ is
$$
\frac{1}{2^{k/2}\,\Gamma(k/2)}\,y^{k/2-1}e^{-y/2},
$$
we say that $T$ **follows** (with respect to $p$) the **chi-squared distribution** $\chi^2_k$ with $k$ **degrees of freedom**. We always write $\chi^2_k$ with the degrees of freedom as a subscript; it is a different symbol from the indicator function $\chi_A$. If $T$ is only defined off a negligible relatively closed subset $N$ of $U$, as a continuous map $U - N \to (0, \infty)$, the phrase is read with respect to the density $p|_{U-N}$.

The following hold.

1. (Moments and small degrees of freedom) Let $T$ follow $\chi^2_k$. Then $\mathbb{E}_p(T) = k$ and $\operatorname{Var}_p(T) = 2k$. For a real $c$, if $k/2 + c > 0$ then
   $$
   \mathbb{E}_p(T^c) = \frac{2^c\,\Gamma(k/2 + c)}{\Gamma(k/2)},
   $$
   and otherwise $\mathbb{E}_p(T^c) = \infty$. In particular $\mathbb{E}_p(1/T)$ is $1/(k-2)$ if $k \ge 3$, and $\infty$ if $k = 1$ or $k = 2$. The density of $\chi^2_1$ at $y$ is $(2\pi y)^{-1/2}e^{-y/2}$, and the density of $\chi^2_2$ is the exponential density with rate $1/2$.
2. (Even densities and squares) Let $f$ be a continuous density on $\mathbb{R}$ with $f(-x) = f(x)$ for all $x$. Then the function $g : (0, \infty) \to \mathbb{R}$ defined by $g(y) = f(\sqrt{y})/\sqrt{y}$ is, with respect to the density $f|_{\mathbb{R}-\{0\}}$ on $\mathbb{R} - \{0\}$, a density of the statistic $\mathbb{R} - \{0\} \to (0, \infty)$ sending $x$ to $x^2$.
3. (Sum of squares) If $Z : U \to \mathbb{R}^k$ has density $\varphi^{(k)}$ and satisfies the pull-back condition, then $\{Z = 0\}$ is a negligible relatively closed subset of $U$ and, off it, $\lVert Z \rVert^2 = Z_1^2 + \cdots + Z_k^2$ follows $\chi^2_k$. Hence if $X_1, \dots, X_k : U \to \mathbb{R}$ are independent with densities, $X_i$ follows $N(\mu_i, \sigma_i^2)$, and $(X_1, \dots, X_k)$ satisfies the pull-back condition, then
   $$
   \sum_{i=1}^{k} \Bigl(\frac{X_i - \mu_i}{\sigma_i}\Bigr)^2
   $$
   follows $\chi^2_k$ off the set of points where every $X_i$ equals $\mu_i$.
4. (Addition of degrees of freedom, and scaling)
   - (i) If $T_1, \dots, T_r : U \to (0, \infty)$ are independent with densities, $T_i$ follows $\chi^2_{k_i}$, and $(T_1, \dots, T_r)$ satisfies the pull-back condition, then $T_1 + \cdots + T_r$ follows $\chi^2_{k_1+\cdots+k_r}$.
   - (ii) If $T : U \to (0, \infty)$ has density $\gamma_{k/2,\lambda}$, then $2\lambda T$ follows $\chi^2_k$. In particular, for a sample of size $n$ from the exponential density $\gamma_{1,\lambda}$, $2\lambda(X_1 + \cdots + X_n)$ follows $\chi^2_{2n}$.
5. (Sums of squares over orthogonal blocks) Let $Z : U \to \mathbb{R}^n$ have density $\varphi^{(n)}$ and satisfy the pull-back condition, and let $u_1, \dots, u_n$ be an orthonormal basis of $\mathbb{R}^n$. Let $r$ be a positive integer, let the integers $j_0, \dots, j_r$ satisfy $0 \le j_0 < j_1 < \cdots < j_r = n$, and for $1 \le i \le r$ put
   $$
   Y_i = \sum_{j=j_{i-1}+1}^{j_i} \langle Z, u_j \rangle^2.
   $$
   Let $N$ be the set of all points at which $Y_i = 0$ for some $i$. Then $N$ is a negligible relatively closed subset of $U$, and on $U - N$ the following hold.
   - (i) $Y_i$ follows $\chi^2_{j_i - j_{i-1}}$.
   - (ii) If $j_0 = 0$, then $Y_1, \dots, Y_r$ are independent with densities. If $j_0 \ge 1$, then the $r + 1$ statistics $(\langle Z, u_1 \rangle, \dots, \langle Z, u_{j_0} \rangle)$, $Y_1, \dots, Y_r$ are independent with densities, and the first has density $\varphi^{(j_0)}$.
   - (iii) If $r = 1$, then
     $$
     \begin{aligned}
     Y_1 &= \lVert Z \rVert^2 - \sum_{j=1}^{j_0} \langle Z, u_j \rangle^2 \\
     &= \Bigl\lVert Z - \sum_{j=1}^{j_0} \langle Z, u_j \rangle u_j \Bigr\rVert^2
     \end{aligned}
     $$
     (the sums are $0$ if $j_0 = 0$).
:::

## 직관

표준정규 통계량의 제곱은 "얼마나 벗어났는가"를 부호 없이 잰 것이고, 제곱합은 $k$차원에서 원점까지의 거리의 제곱입니다. 자유도는 더한 제곱의 개수입니다. 제곱 하나의 평균이 $1$, 분산이 $2$이므로 $k$개를 더하면 평균이 $k$, 분산이 $2k$입니다.

$\varphi(x)$의 지수에 이미 $x^2/2$이 있으므로 $y = x^2$으로 바꾸면 $e^{-y/2}$이 나오고, 길이가 바뀌는 비율에서 $y^{-1/2}$이 나옵니다. 모양이 $1/2$이고 비율이 $1/2$인 감마밀도입니다. 비율이 같은 감마밀도는 더하면 모양이 더해지므로 나머지는 저절로 따라옵니다.

(5)는 피타고라스 정리에 확률을 얹은 것입니다. $\lVert Z \rVert^2$을 서로 직교하는 방향들의 제곱으로 나누면, 묶음마다 자기 차원만큼의 자유도를 가져가고 묶음끼리는 독립입니다. 표본에서 평균이나 직선을 맞춘 뒤 남은 부분의 제곱합이 카이제곱분포를 따르고 맞춘 값과 독립이라는 사실들은 모두 이 진술에서 기저를 고르는 문제가 됩니다.

원점을 빼는 것은 값이 양수인 곳에서만 밀도를 적으려는 것입니다. 한 점은 확률이 $0$이므로 확률에는 영향이 없습니다.

## 증명

:::idea
제곱 하나는 구간 $[a, b]$로 가는 점들이 $[\sqrt{a}, \sqrt{b}]$와 그 부호를 바꾼 것이라는 데서 계산한다. 제곱합은 좌표가 하나도 $0$이 아닌 곳에서 감마밀도의 덧셈을 쓴 뒤 원점만 뺀 곳으로 넓힌다. (5)는 $u_j$를 행으로 하는 직교행렬을 곱하면 좌표의 묶음에 대한 말이 된다.
:::

:::hint
$x$를 $x^2$으로 보내는 함수로 $[a, b]$를 되돌리면 무엇인가($0 < a \le b$)? $\int_a^b g(y)\,dy$에서 $y = t^2$으로 바꾸어 보라.
:::

:::hint
$\mathbb{R}^k$에서 어느 좌표가 $0$인 점들을 빼면 각 좌표의 제곱은 $(0, \infty)$로 가는 독립인 통계량이다. 뺀 점들을 원점만 남기고 되돌려 넣어도 되는 까닭은 무엇인가?
:::

:::proof
[[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (n)을 "밀도 (n)", [[density-of-a-statistic|연속인 통계량의 밀도]]의 (n)을 "통계량 (n)", [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 (n)을 "독립 (n)", [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 (n)을 "감마 (n)", [[normal-distribution|정규분포]]의 (n)을 "정규 (n)", [[integral-on-an-open-set|열린집합 위의 적분]]의 (n)을 "적분 (n)", [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (n)을 "바꾸기 (n)"이라 부른다.

**(1)의 증명.** 감마 (4)에 $a = k/2$, $\lambda = 1/2$을 넣은 것이다. 평균은 $(k/2)/(1/2) = k$, 분산은 $(k/2)/(1/4) = 2k$이고, $k/2 > 1$, 곧 $k \ge 3$이면 $1/T$의 기댓값은 $(1/2)/(k/2 - 1) = 1/(k-2)$이며 $k \le 2$이면 $\infty$이다. [[gamma-of-one-half|감마함수의 1/2 에서의 값]]의 (1)에 의해 $\Gamma(1/2) = \sqrt{\pi}$이므로 $k = 1$의 밀도는 $(2\pi)^{-1/2}y^{-1/2}e^{-y/2}$이고, [[gamma-function|감마함수]]의 (4)에 의해 $\Gamma(1) = 1$이므로 $k = 2$의 밀도는 $\tfrac{1}{2}e^{-y/2}$이다.

**(2)의 증명.** 적분 (6)의 (i)과 밀도 (8)의 (i)에 의해 $f|_{\mathbb{R}-\{0\}}$은 밀도이다. $g$는 연속이고 $0$ 이상이다. $x$를 $x^2$으로 보내는 통계량을 $S$라 하자. $0 < a \le b$라 하면
$$
\begin{aligned}
&\{S \in [a, b]\} \\
&\quad = [-\sqrt{b}, -\sqrt{a}] \cup [\sqrt{a}, \sqrt{b}]
\end{aligned}
$$
이고, 서로소인 두 닫힌구간의 합집합이므로 밀도 (3)의 (ii)와 (i)에 의해 사건이다. 두 구간의 확률은 $f$가 짝함수이므로 같다($t$를 $-t$로 바꾸는 바꾸기 (2)). 또 $(0, \infty)$에서 $t$를 $t^2$으로 보내는 함수는 연속미분가능하고 단사이며 미분계수 $2t$가 $0$이 아니므로, 바꾸기 (2)에 의해
$$
\begin{aligned}
\int_a^b g(y)\,dy &= \int_{\sqrt{a}}^{\sqrt{b}} \frac{f(t)}{t}\,2t\,dt \\
&= 2\int_{\sqrt{a}}^{\sqrt{b}} f(t)\,dt
\end{aligned}
$$
이고, 이것은 $S$의 값이 $[a, b]$에 들 확률이다. $g$가 밀도라는 것은 바꾸기 (3)과 $f$가 짝함수라는 것, 적분 (5)의 (iii)에서
$$
\begin{aligned}
\int_{(0,\infty)} g &= 2\int_{(0,\infty)} f \\
&= \int_{\mathbb{R}-\{0\}} f = 1
\end{aligned}
$$
이기 때문이다. 따라서 $g$는 $S$의 밀도이다.

**(3)의 증명.** 먼저 $\mathbb{R}^k$ 위의 밀도 $\varphi^{(k)}$에 관해, $S(z) = \lVert z \rVert^2$으로 정한 $S : \mathbb{R}^k - \{0\} \to (0, \infty)$가 $\chi^2_k$를 따른다는 것을 보이자. $M_0$을 어느 성분이 $0$인 점 전체의 집합이라 하면 적분 (6)의 (i)에 의해 $M_0$은 $\mathbb{R}^k$에서 뺄 수 있는 집합이고, $V = \mathbb{R}^k - M_0$은 $\mathbb{R} - \{0\}$을 $k$번 이어 붙인 것이다. $\psi$를 $\varphi$를 $\mathbb{R} - \{0\}$으로 제한한 밀도라 하면, $\varphi^{(k)}$을 $V$로 제한한 것은 $\psi \otimes \cdots \otimes \psi$이고 이것은 연속이고 모든 값이 양수이다. 독립 (5)의 (i)에 의해 $V$의 $k$개의 좌표는 이 밀도에 관해 독립이고 모두 $\psi$를 밀도로 가진다. (2)를 $f = \varphi$로 쓰면 좌표의 제곱의 밀도는
$$
\frac{\varphi(\sqrt{y})}{\sqrt{y}} = \frac{1}{\sqrt{2\pi}}\,y^{-1/2}e^{-y/2}
$$
이고, (1)에 의해 이것은 $\gamma_{1/2,1/2}(y)$이다. 독립 (3)의 (ii)에 의해 $z_1^2, \dots, z_k^2$은 $V$에서 밀도의 뜻으로 독립이다. 감마 (7)의 (ii)에 의해 $S|_V$는 $\gamma_{k/2,1/2}$를 밀도로 가진다. $M_0 - \{0\}$은 $\mathbb{R}^k - \{0\}$에서 뺄 수 있는 집합이고(적분 (6)의 (i)) 그것을 빼면 $V$이므로, 통계량 (8)의 (i)에 의해 $\gamma_{k/2,1/2}$는 $S$의 밀도이다.

이제 $Z$에 감마 (2)를 $M = \{0\}$과 이 $S$로 쓰면 첫 진술을 얻는다. $X_1, \dots, X_k$에 대해서는, $\mathbb{R}^k$에서 $i$번째 성분이 $(x_i - \mu_i)/\sigma_i$인 사상을 $A$라 하면 $A$는 감마 (1)의 (ii)에 의해 되돌림 조건을 만족하고, 감마 (1)의 (iv)에 의해 $Z = A \circ (X_1, \dots, X_k)$도 그렇다. $(X_1, \dots, X_k)$의 밀도는 독립 (2)의 (i)에 의해 $N(\mu_i, \sigma_i^2)$의 정규밀도들의 곱밀도이고, 이 밀도에 관해 $A$의 성분은 정규 (2), 독립 (5)의 (i)과 (3)의 (ii)에 의해 독립이며 $N(0, 1)$을 따른다. 곧 $\varphi^{(k)}$은 $A$의 밀도이고, 감마 (2)에 의해 $Z$의 밀도이다. $Z = 0$인 것은 정확히 모든 $i$에서 $X_i = \mu_i$일 때이다.

**(4)의 증명.** (i)은 감마 (7)의 (ii)에서 $a_i = k_i/2$, $\lambda = 1/2$인 경우이다. (ii)의 앞부분은 감마 (5)이다. 지수밀도의 표본에서는 감마 (7)의 (ii)에 의해 합이 $\gamma_{n,\lambda}$를 밀도로 가지고 $n = 2n/2$이다.

**(5)의 증명.** $u_j$를 $j$번째 행으로 하는 행렬 $Q$는 직교행렬이고, 정규 (3)의 (i)에 의해 $QZ = (\langle Z, u_1 \rangle, \dots, \langle Z, u_n \rangle)$은 $\varphi^{(n)}$을 밀도로 가지고 되돌림 조건을 만족한다. $\mathbb{R}^n$의 점 $w$를 처음 $j_0$개의 성분($j_0 = 0$이면 없다)과, 크기가 $k_i = j_i - j_{i-1}$인 묶음 $w[i]$들($1 \le i \le r$)로 나누자. $M_i$를 $w[i] = 0$인 점 전체의 집합이라 하면, 한 점 $\{0\}$은 $\mathbb{R}^{k_i}$에서 뺄 수 있는 집합이므로 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (1)의 (iii)에 의해 $M_i$는 $\mathbb{R}^n$에서 뺄 수 있는 집합이고, 적분 (6)의 (i)에 의해 $M = M_1 \cup \cdots \cup M_r$도 그렇다. $N = \{QZ \in M\}$이므로 되돌림 조건에 의해 $N$은 $U$에서 뺄 수 있는 집합이다.

$V = \mathbb{R}^n - M$은 $\mathbb{R}^{j_0}$($j_0 = 0$이면 없다)과 $\mathbb{R}^{k_1} - \{0\}, \dots, \mathbb{R}^{k_r} - \{0\}$을 차례로 이어 붙인 것이고, $\varphi^{(n)}$을 $V$로 제한한 것은 $\varphi^{(j_0)}$과 $\varphi^{(k_i)}$을 $\mathbb{R}^{k_i} - \{0\}$으로 제한한 것들의 곱밀도이다. 독립 (5)의 (i)에 의해 묶음들은 이 밀도에 관해 독립이다. (3)의 증명에서 보인 것에 의해 $\lVert w[i] \rVert^2$은 $\chi^2_{k_i}$를 따른다. 첫 묶음에는 항등함수를, 나머지 묶음에는 노름의 제곱을 써서 독립 (3)의 (ii)를 쓰면, 첫 묶음과 $\lVert w[1] \rVert^2, \dots, \lVert w[r] \rVert^2$은 밀도의 뜻으로 독립이다. 이들을 이어 붙인 사상을 $S$라 하면 $S$의 밀도는 $\varphi^{(j_0)}$과 $\gamma_{k_1/2,1/2}, \dots, \gamma_{k_r/2,1/2}$의 곱밀도이고, 감마 (2)에 의해 이것은 $U - N$에서 $S \circ QZ$의 밀도이다. $S \circ QZ$의 성분이 (ii)의 통계량들이므로 (i)과 (ii)가 성립한다.

(iii) [[orthonormal-basis|정규직교 기저]]의 (3)에 의해 $\lVert Z \rVert^2 = \sum_{j=1}^{n} \langle Z, u_j \rangle^2$이므로 첫 등식이 성립한다. 같은 항목의 (2)에 의해 $Z - \sum_{j \le j_0} \langle Z, u_j \rangle u_j = \sum_{j > j_0} \langle Z, u_j \rangle u_j$이고, 그 노름의 제곱은 다시 (3)에 의해 $Y_1$이다.
:::

## 예시와 반례

:::example[평면에서 원점까지의 거리]
$Z_1$, $Z_2$가 $\varphi$에서 뽑은 크기 $2$인 표본이면 $Z_1^2 + Z_2^2$은 $\chi^2_2$, 곧 비율이 $1/2$인 지수밀도를 따릅니다. 따라서 양수 $\rho$에 대하여 점 $(Z_1, Z_2)$가 원점에서 $\rho$보다 멀리 있을 확률은
$$
P(Z_1^2 + Z_2^2 > \rho^2) = e^{-\rho^2/2}
$$
입니다. 한 좌표만 보면 $P(|Z_1| > \rho) = 2(1 - \Phi(\rho))$로 표준정규 누적함수가 남지만, 두 좌표를 함께 보면 지수함수만으로 적을 수 있습니다.
:::

:::example[두 표본의 합과 차]
$n = 2$이고 $u_1 = (1, 1)/\sqrt{2}$, $u_2 = (1, -1)/\sqrt{2}$라 합시다. (5)를 $j_0 = 1$, $r = 1$로 쓰면 $(Z_1 + Z_2)/\sqrt{2}$와 $(Z_1 - Z_2)^2/2$은 $Z_1 = Z_2$인 점들을 뺀 곳에서 독립이고, 뒤의 것은 $\chi^2_1$을 따릅니다. $(Z_1 - Z_2)^2/2$은 두 값과 그 평균의 차의 제곱을 더한 것과 같습니다.
:::

:::counterexample[독립이 아닌 두 제곱]
$Z$가 $N(0, 1)$을 따르면 $Z^2 + Z^2 = 2Z^2$은 [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 (5)에 의해 $\gamma_{1/2,1/4}$를 밀도로 가지고, $\chi^2_2$를 따르지 않습니다. 평균은 $2$로 같지만 분산은 $8$로, $\chi^2_2$의 분산 $4$와 다릅니다. (4)의 (i)에서 독립을 뺄 수 없습니다.
:::

:::counterexample[직교하지 않는 두 방향]
$Z_1$, $Z_2$가 $\varphi$에서 뽑은 크기 $2$인 표본이고 $u = (1, 0)$, $v = (3/5, 4/5)$라 합시다. $\langle Z, u \rangle$와 $\langle Z, v \rangle$는 각각 $N(0, 1)$을 따르므로 제곱은 각각 $\chi^2_1$을 따릅니다. 그러나 둘의 공분산은 $3/5$이므로 독립이 아니고, 제곱의 합의 분산은 $4 + 4 \cdot (3/5)^2 = 136/25$이어서 $\chi^2_2$의 분산 $4$보다 큽니다. (5)는 정규직교 기저의 좌표에 대한 진술입니다.
:::

## 확인 질문

:::check[$T$가 $\chi^2_k$를 따를 때 2T 는 어떤 분포를 따르나요? 자유도가 2k 인 카이제곱분포인가요?]
아닙니다. $2T$의 밀도는 비율이 $1/4$인 감마밀도 $\gamma_{k/2,1/4}$입니다. 평균은 $2k$로 $\chi^2_{2k}$와 같지만 분산은 $8k$로 $\chi^2_{2k}$의 분산 $4k$와 다릅니다. 자유도는 독립인 것을 더할 때 늘어납니다.
:::

:::check[$k = 2$일 때 $\chi^2_2$를 따르는 T 의 평균은 2 인데 1/T 의 기댓값이 ∞ 인 까닭은 무엇인가요?]
$\chi^2_2$의 밀도는 $0$ 가까이에서 $1/2$에 가까우므로 $1/y$을 곱하면 $0$ 가까이에서 $1/(2y)$처럼 커지고, 그 적분은 $\infty$입니다. 자유도가 $3$ 이상이면 밀도가 $0$에서 충분히 작아져 적분이 유한합니다.
:::
