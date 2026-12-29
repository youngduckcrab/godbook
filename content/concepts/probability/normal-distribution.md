---
title: 정규분포
title_en: The Normal Distribution
aliases: [정규밀도, 가우스 분포, "N(μ, σ²)", 표준화, "독립인 정규 통계량의 일차결합", normal distribution, normal density, Gaussian distribution, standardization, linear combination of independent normal variables]
kind: theorem
field: probability
msc: ["60E05", "62E15"]
level: undergrad
summary: "표준정규 밀도를 늘이고 옮긴 밀도로 정규분포 N(μ, σ²)를 정한다. 평균이 μ, 분산이 σ² 이고 모든 중심적률이 알려진 값이라는 것, 일차함수로 옮겨도 정규분포라는 것을 보인다. 표준정규 표본의 결합밀도는 노름만의 함수이므로 직교행렬을 곱해도 그대로이고, 이것에서 독립인 정규 통계량의 일차결합이 다시 정규분포를 따른다는 것이 나온다."
requires: [probability-density-on-an-open-set, expectation-with-respect-to-a-density, density-of-a-statistic, independence-and-samples-with-densities, gamma-and-beta-densities, integral-on-an-open-set, change-of-variables-on-open-sets, standard-normal-density, standard-normal-cumulative-function, gaussian-moments, factorial-from-zero, standard-inner-product, norm-in-inner-product-space, orthonormal-list, orthonormal-basis-exists, orthogonal-matrix, exponential-function]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "4.2절 Main Theorems and Proofs, Definition 4.5 (p.26), Proposition 4.12 의 2번, Theorem 4.13 의 1번과 2번 (p.27); 4.3절 Worked Examples, Example 4.16 의 마지막 문장 (p.28), Example 4.21 (p.29); 6.5절, Example 6.18 (p.48); 7.7절 Exercise 7.5 (p.61)와 그 풀이 (p.225)"
    checked: original
    note: "출처 Theorem 4.13 의 1번은 다변량 정규 벡터의 일차변환이 정규라는 것을 말하고, 성분의 모든 일차결합이 정규인 벡터를 다변량 정규라 하는 정의(Definition 4.5)와 평균·공분산행렬의 변환식(Proposition 4.12 의 2번)으로 증명한다. Example 4.16 은 독립인 정규 통계량의 합이 정규라는 것을 합성곱으로 보일 수 있다고 적고, Example 6.18(p.48)은 같은 사실을 특성함수로 보인다. 이 항목의 (4)는 정규직교 열에 관한 (3)으로 증명하고, 다변량 정규분포를 따로 정하지 않는다. Example 4.21 은 두 성분이 각각 정규이지만 합이 정규가 아닌 예로, 반례 '독립이 아닌 두 정규 통계량'은 같은 현상의 더 간단한 경우이다. Exercise 7.5(p.61)의 풀이(p.225)는 표준정규분포에서 Z^{2m} 의 기댓값이 1·3·…·(2m − 1) 이라는 것을 쓰며, (1)에 있는 값이다."
  - ref: statproofbook
    loc: "Definition: Normal distribution (D/norm); Proof: norm-pdf, norm-snorm, norm-mean, norm-var, norm-lincomb, norm-corrind, norm-margjoint"
    checked: original
    note: "출처 norm-snorm 은 표준화한 것이 표준정규분포를 따른다는 것을 누적분포함수로 증명한다. 이 항목의 (2)는 밀도를 옮기는 식으로 증명한다. norm-lincomb 은 독립인 정규 확률변수의 일차결합을 다변량 정규분포의 일차변환 정리로 증명하고, 계수가 모두 0 인 경우를 따로 말하지 않는다. 이 항목의 (4)는 계수가 모두 0 인 경우를 뺀다. norm-corrind 와 norm-margjoint 는 각각 정규인 두 확률변수가 상관없어도 독립이 아닐 수 있고 함께 정규가 아닐 수 있다는 것으로, 반례 '독립이 아닌 두 정규 통계량'과 같은 현상이다."
  - ref: kolesar-eco517-lecture-notes
    loc: "1강 5.2절의 Normal (p.14); 6절, Digression (p.15), 성질 3, 4, Remark 2 (p.16)"
    checked: original
    note: "6절의 성질 3, 4 는 다변량 정규 벡터의 일차변환이 정규라는 것이다. Remark 2 는 X 에 독립인 부호 W 를 곱한 Y = WX 가 정규이지만 X + Y 가 확률 1/2 로 0 이라는 예이고, 반례 '독립이 아닌 두 정규 통계량'과 같은 발상이다. p.15 의 Digression 은 주변밀도는 정규이지만 결합밀도는 정규가 아닌 밀도를 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
표준정규 밀도함수 $\varphi(x)$는 [[standard-normal-density|표준정규 밀도함수]]의 것이고, $\Phi(x)$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이다. 밀도와 확률은 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 것이고, 기댓값과 분산은 [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 것이며, 통계량의 밀도는 [[density-of-a-statistic|연속인 통계량의 밀도]]의 것이다. 밀도의 뜻으로 독립, $(T_1, \dots, T_r)$, $p^{(n)}$, 표본과 표본평균 $\overline{X}_n$은 [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 것이고, 되돌림 조건은 [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 것이다. $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]]을 주고, 정규직교 열은 [[orthonormal-list|직교하는 열과 정규직교 열]]의 것, 직교행렬은 [[orthogonal-matrix|직교행렬]]의 것이다. $0$ 이상인 정수 $k$의 계승 $k!$은 [[factorial-from-zero|0부터의 계승]]의 것이다. $n$, $r$는 자연수이고, $U$는 유클리드 공간의 공집합이 아닌 열린집합이며, $p$는 $U$ 위의 밀도이다.

**정규밀도와 정규분포.** 실수 $\mu$와 양의 실수 $\sigma$에 대하여
$$
\begin{aligned}
\varphi_{\mu,\sigma^2}(x) &= \frac{1}{\sigma}\,\varphi\Bigl(\frac{x-\mu}{\sigma}\Bigr) \\
&= \frac{1}{\sigma\sqrt{2\pi}}\,e^{-(x-\mu)^2/(2\sigma^2)}
\end{aligned}
$$
로 정한 함수 $\varphi_{\mu,\sigma^2} : \mathbb{R} \to \mathbb{R}$를 **정규밀도**(normal density)라 한다. $\varphi_{0,1}(x) = \varphi(x)$이다. 연속인 $T : U \to \mathbb{R}$가 $\varphi_{\mu,\sigma^2}$를 밀도로 가질 때, $T$가 ($p$에 관해) **정규분포**(normal distribution) $N(\mu, \sigma^2)$를 **따른다**고 한다. $N(0, 1)$을 **표준정규분포**라 한다. $\sigma = 0$인 경우는 정하지 않는다.

다음이 성립한다. $\mu$, $\mu_1, \dots, \mu_n$, $b$, $c$는 실수이고 $\sigma$, $\sigma_1, \dots, \sigma_n$은 양의 실수이다.

1. (밀도와 적률) $\varphi_{\mu,\sigma^2}$는 $\mathbb{R}$ 위의 밀도이고 연속이며 모든 값이 양수이다. $T$가 $N(\mu, \sigma^2)$를 따르면 $\mathbb{E}_p(T) = \mu$이고 $\operatorname{Var}_p(T) = \sigma^2$이다. 더 일반적으로 $0$ 이상인 모든 정수 $k$에서 $(T - \mu)^k$의 기댓값이 있고
   $$
   \begin{aligned}
   \mathbb{E}_p\bigl((T-\mu)^{2k+1}\bigr) &= 0, \\
   \mathbb{E}_p\bigl((T-\mu)^{2k}\bigr) &= \frac{(2k)!}{2^k\,k!}\,\sigma^{2k}
   \end{aligned}
   $$
   이다. 특히 $\operatorname{Var}_p\bigl((T-\mu)^2\bigr) = 2\sigma^4$이다. 또 $\mathbb{E}_p(|T - \mu|) = 2\sigma/\sqrt{2\pi}$이다. 따라서 $T$가 $N(\mu, \sigma^2)$와 $N(\mu', \sigma'^2)$를 모두 따르면($\sigma' > 0$) $\mu = \mu'$이고 $\sigma = \sigma'$이다.
2. (일차함수와 표준화) $T$가 $N(\mu, \sigma^2)$를 따르고 $c \ne 0$이면 $cT + b$는 $N(c\mu + b, c^2\sigma^2)$를 따른다. 특히 $(T - \mu)/\sigma$는 $N(0, 1)$을 따른다. 모든 실수 $x$에서 $\{T \le x\}$는 사건이고
   $$
   P_p(T \le x) = \Phi\Bigl(\frac{x-\mu}{\sigma}\Bigr)
   $$
   이다.
3. (표준정규 표본의 회전) $\varphi$에서 뽑은 크기 $n$인 표본의 밀도는 $\mathbb{R}^n$에서
   $$
   \varphi^{(n)}(z) = \frac{1}{(2\pi)^{n/2}}\,e^{-\lVert z \rVert^2/2}
   $$
   이다. $Z : U \to \mathbb{R}^n$이 $\varphi^{(n)}$을 밀도로 가지고 되돌림 조건을 만족한다고 하자.
   - (i) $Q$가 $n \times n$ 직교행렬이면, $x$를 $QZ(x)$로 보내는 통계량도 $\varphi^{(n)}$을 밀도로 가지고 되돌림 조건을 만족한다.
   - (ii) $u_1, \dots, u_r$가 $\mathbb{R}^n$의 정규직교 열이면, $\langle Z, u_1 \rangle, \dots, \langle Z, u_r \rangle$는 밀도의 뜻으로 독립이고 모두 $N(0, 1)$을 따른다.
4. (독립인 정규 통계량의 일차결합) $X_1, \dots, X_n : U \to \mathbb{R}$가 밀도의 뜻으로 독립이고 $X_i$가 $N(\mu_i, \sigma_i^2)$를 따르며 $(X_1, \dots, X_n)$이 되돌림 조건을 만족한다고 하자. $a_1, \dots, a_n$이 모두 $0$은 아닌 실수이면 $a_1X_1 + \cdots + a_nX_n + b$는
   $$
   N\Bigl(\sum_{i=1}^{n} a_i\mu_i + b,\ \sum_{i=1}^{n} a_i^2\sigma_i^2\Bigr)
   $$
   를 따른다. 특히 $\varphi_{\mu,\sigma^2}$에서 뽑은 크기 $n$인 표본의 표본평균 $\overline{X}_n$은 $N(\mu, \sigma^2/n)$을 따른다.
5. (분산이 같을 때의 회전) (4)의 가정에 더해 $\sigma_1 = \cdots = \sigma_n = \sigma$라 하고, $X = (X_1, \dots, X_n)$, $m = (\mu_1, \dots, \mu_n)$이라 하자. $Q$가 $n \times n$ 직교행렬이면 $QX$의 $n$개의 성분은 밀도의 뜻으로 독립이고, $j$번째 성분은 $N((Qm)_j, \sigma^2)$를 따른다.

(3)–(5)의 되돌림 조건은 $p$가 연속이고 모든 값이 양수이면 저절로 성립하고, $U = \mathbb{R}^n$이고 $Z$나 $(X_1, \dots, X_n)$이 항등사상일 때도 그렇다.
:::

:::english
The standard normal density function $\varphi(x)$ is that of the entry on the standard normal density, and $\Phi(x)$ that of the entry on the standard normal cumulative distribution function. Densities and probabilities are those of the entry on probability densities on an open set, expectations and variances those of the entry on expectation with respect to a density, and the density of a statistic that of the entry on the density of a continuous statistic. Independence with densities, $(T_1, \dots, T_r)$, $p^{(n)}$, samples and the sample mean $\overline{X}_n$ are those of the entry on independence with densities, and the pull-back condition is that of the entry on gamma and beta densities. $\mathbb{R}^n$ carries the standard inner product and its norm; orthonormal lists and orthogonal matrices are those of their entries. The factorial $k!$ of an integer $k \ge 0$ is that of the entry on factorials from zero. Here $n$, $r$ are positive integers, $U$ is a nonempty open subset of a Euclidean space, and $p$ is a density on $U$.

**Normal densities and normal distributions.** For a real $\mu$ and a positive real $\sigma$, the function $\varphi_{\mu,\sigma^2} : \mathbb{R} \to \mathbb{R}$ defined by
$$
\begin{aligned}
\varphi_{\mu,\sigma^2}(x) &= \frac{1}{\sigma}\,\varphi\Bigl(\frac{x-\mu}{\sigma}\Bigr) \\
&= \frac{1}{\sigma\sqrt{2\pi}}\,e^{-(x-\mu)^2/(2\sigma^2)}
\end{aligned}
$$
is called a **normal density**. We have $\varphi_{0,1}(x) = \varphi(x)$. When a continuous $T : U \to \mathbb{R}$ has density $\varphi_{\mu,\sigma^2}$, we say that $T$ **follows** (with respect to $p$) the **normal distribution** $N(\mu, \sigma^2)$. $N(0, 1)$ is the **standard normal distribution**. The case $\sigma = 0$ is not defined.

The following hold, where $\mu$, $\mu_1, \dots, \mu_n$, $b$, $c$ are reals and $\sigma$, $\sigma_1, \dots, \sigma_n$ are positive reals.

1. (Density and moments) $\varphi_{\mu,\sigma^2}$ is a density on $\mathbb{R}$, continuous with all values positive. If $T$ follows $N(\mu, \sigma^2)$, then $\mathbb{E}_p(T) = \mu$ and $\operatorname{Var}_p(T) = \sigma^2$. More generally, for every integer $k \ge 0$ the expectation of $(T - \mu)^k$ exists and
   $$
   \begin{aligned}
   \mathbb{E}_p\bigl((T-\mu)^{2k+1}\bigr) &= 0, \\
   \mathbb{E}_p\bigl((T-\mu)^{2k}\bigr) &= \frac{(2k)!}{2^k\,k!}\,\sigma^{2k}.
   \end{aligned}
   $$
   In particular $\operatorname{Var}_p\bigl((T-\mu)^2\bigr) = 2\sigma^4$. Also $\mathbb{E}_p(|T - \mu|) = 2\sigma/\sqrt{2\pi}$. Hence if $T$ follows both $N(\mu, \sigma^2)$ and $N(\mu', \sigma'^2)$ (with $\sigma' > 0$), then $\mu = \mu'$ and $\sigma = \sigma'$.
2. (Affine functions and standardization) If $T$ follows $N(\mu, \sigma^2)$ and $c \ne 0$, then $cT + b$ follows $N(c\mu + b, c^2\sigma^2)$. In particular $(T - \mu)/\sigma$ follows $N(0, 1)$. For every real $x$ the set $\{T \le x\}$ is an event and
   $$
   P_p(T \le x) = \Phi\Bigl(\frac{x-\mu}{\sigma}\Bigr).
   $$
3. (Rotation of a standard normal sample) The density of a sample of size $n$ from $\varphi$ is, on $\mathbb{R}^n$,
   $$
   \varphi^{(n)}(z) = \frac{1}{(2\pi)^{n/2}}\,e^{-\lVert z \rVert^2/2}.
   $$
   Let $Z : U \to \mathbb{R}^n$ have density $\varphi^{(n)}$ and satisfy the pull-back condition.
   - (i) If $Q$ is an $n \times n$ orthogonal matrix, then the statistic sending $x$ to $QZ(x)$ also has density $\varphi^{(n)}$ and satisfies the pull-back condition.
   - (ii) If $u_1, \dots, u_r$ is an orthonormal list in $\mathbb{R}^n$, then $\langle Z, u_1 \rangle, \dots, \langle Z, u_r \rangle$ are independent with densities and all follow $N(0, 1)$.
4. (Linear combinations of independent normal statistics) Let $X_1, \dots, X_n : U \to \mathbb{R}$ be independent with densities, let $X_i$ follow $N(\mu_i, \sigma_i^2)$, and let $(X_1, \dots, X_n)$ satisfy the pull-back condition. If $a_1, \dots, a_n$ are reals that are not all $0$, then $a_1X_1 + \cdots + a_nX_n + b$ follows
   $$
   N\Bigl(\sum_{i=1}^{n} a_i\mu_i + b,\ \sum_{i=1}^{n} a_i^2\sigma_i^2\Bigr).
   $$
   In particular, the sample mean $\overline{X}_n$ of a sample of size $n$ from $\varphi_{\mu,\sigma^2}$ follows $N(\mu, \sigma^2/n)$.
5. (Rotation with equal variances) In addition to the assumptions of (4), let $\sigma_1 = \cdots = \sigma_n = \sigma$, and put $X = (X_1, \dots, X_n)$, $m = (\mu_1, \dots, \mu_n)$. If $Q$ is an $n \times n$ orthogonal matrix, then the $n$ components of $QX$ are independent with densities, and the $j$-th component follows $N((Qm)_j, \sigma^2)$.

The pull-back condition in (3)–(5) holds automatically if $p$ is continuous with all values positive, and also if $U = \mathbb{R}^n$ and $Z$ or $(X_1, \dots, X_n)$ is the identity map.
:::

## 직관

$\varphi(x)$의 그래프를 가로로 $\sigma$배 늘이고 $\mu$만큼 옮긴 뒤, 넓이가 $1$로 남도록 높이를 $\sigma$로 나눈 것이 $\varphi_{\mu,\sigma^2}$입니다. 그래서 정규분포에 대한 물음은 모두 $(T - \mu)/\sigma$로 바꾸어 표준정규분포에서 답할 수 있습니다.

(3)이 이 항목의 중심입니다. 표준정규 밀도 $n$개를 곱하면 지수에 $z_1^2 + \cdots + z_n^2$이 모여 $\lVert z \rVert^2$만 남습니다. 원점에서의 거리만 보는 밀도이므로 좌표축을 어떻게 돌려도 모양이 같습니다. 돌린 좌표축에서 잰 값들도 다시 독립인 표준정규 통계량이라는 뜻입니다.

일차결합이 정규분포를 따르는 것은 그 한 경우입니다. $a_1Z_1 + \cdots + a_nZ_n$은 $Z$를 벡터 $a$의 방향으로 잰 값의 $\lVert a \rVert$배입니다. 그 방향을 첫째 축으로 삼도록 돌리면 $\lVert a \rVert$에 표준정규 통계량 하나를 곱한 것이 됩니다. 합의 밀도를 구하려고 복잡한 적분을 할 필요가 없습니다.

## 증명

:::idea
(1)과 (2)는 $\varphi$를 일차함수로 옮기는 계산이다. (3)은 직교행렬이 노름을 보존하고 행렬식의 절댓값이 $1$이라는 것이다. (4)는 표준화한 뒤, 계수로 만든 단위벡터 하나를 정규직교 기저로 늘려 (3)을 쓴다.
:::

:::hint
$\lVert u \rVert = 1$인 벡터 $u$를 첫째 행으로 가지는 직교행렬이 있는가? 그 행렬을 $Z$에 곱하면 첫째 성분은 무엇인가?
:::

:::proof
[[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 (n)을 "기댓값 (n)", [[density-of-a-statistic|연속인 통계량의 밀도]]의 (n)을 "통계량 (n)", [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 (n)을 "독립 (n)", [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 (n)을 "감마 (n)", [[integral-on-an-open-set|열린집합 위의 적분]]의 (n)을 "적분 (n)"이라 부른다.

**(1)의 증명.** [[standard-normal-density|표준정규 밀도함수]]의 (1), (2), (3)과 적분 (9)의 (ii)에 의해 $\varphi$는 $\mathbb{R}$ 위의 밀도이고 연속이며 모든 값이 양수이다. 밀도 $\varphi$에 관해 항등함수의 밀도는 $\varphi$이므로, 통계량 (6)의 (iii)에 의해 $z$를 $\sigma z + \mu$로 보내는 함수의 밀도는 $\sigma^{-1}\varphi((x-\mu)/\sigma) = \varphi_{\mu,\sigma^2}(x)$이다. 따라서 $\varphi_{\mu,\sigma^2}$는 밀도이고, 연속이며 양수이다.

$T$가 $N(\mu, \sigma^2)$를 따른다고 하자. $m$을 $0$ 이상인 정수라 하자. 통계량 (2)의 (ii)를 $T$에 한 번, 방금의 일차함수에 한 번 쓰면
$$
\begin{aligned}
&\mathbb{E}_p(|T-\mu|^m) \\
&\quad = \int_{\mathbb{R}} |x-\mu|^m\varphi_{\mu,\sigma^2}(x)\,dx \\
&\quad = \sigma^m\int_{\mathbb{R}} |z|^m\varphi(z)\,dz
\end{aligned}
$$
이고, 이것은 [[gaussian-moments|표준정규 밀도함수의 적률]]의 (5)와 적분 (9)의 (ii)에 의해 유한하다. 따라서 $(T-\mu)^m$의 기댓값이 있고, 절댓값을 뗀 같은 식이 성립한다. 적률의 값은 같은 항목의 (3)과 적분 (9)의 (iii)에서, $m = 1$의 절댓값의 기댓값은 같은 항목의 (5)에서 나온다. $m = 1, 2$에서 $\mathbb{E}_p(T) = \mu$, $\operatorname{Var}_p(T) = \sigma^2$이고, $m = 2, 4$에서
$$
\begin{aligned}
\operatorname{Var}_p\bigl((T-\mu)^2\bigr) &= 3\sigma^4 - (\sigma^2)^2 \\
&= 2\sigma^4
\end{aligned}
$$
이다. $T$의 평균과 분산은 $T$와 $p$로 정해지므로 마지막 문장도 성립한다.

**(2)의 증명.** 통계량 (6)의 (iii)에 의해 $cT + b$의 밀도로
$$
\begin{aligned}
&\frac{1}{|c|}\,\varphi_{\mu,\sigma^2}\Bigl(\frac{x-b}{c}\Bigr) \\
&\quad = \frac{1}{|c|\sigma}\,\varphi\Bigl(\frac{x-(c\mu+b)}{c\sigma}\Bigr)
\end{aligned}
$$
를 잡을 수 있다. $\varphi$는 짝함수이므로 인자의 분모 $c\sigma$를 $|c|\sigma$로 바꾸어도 되고, 이것은 평균 자리가 $c\mu + b$, 분산 자리가 $c^2\sigma^2$인 정규밀도이다. $c = 1/\sigma$, $b = -\mu/\sigma$이면 표준화를 얻는다.

$Y = (T - \mu)/\sigma$라 하고 $y = (x - \mu)/\sigma$라 하면 $\{T \le x\} = \{Y \le y\}$이다. 통계량 (7)의 (i)에 의해 이것은 사건이고, 그 확률은 $\{t \in \mathbb{R} : t \le y\}$의 $\varphi$에 관한 확률이다. 한 점 $y$를 빼도 되므로(적분 (6)의 (ii)) 적분 (5)의 (iii)과 (9)의 (ii)에 의해 그 값은 이상적분 $\int_{-\infty}^{y}\varphi(t)\,dt = \Phi(y)$이다.

**(3)의 증명.** $\varphi^{(n)}(z)$는 $\varphi(z_1) \cdots \varphi(z_n)$이므로 [[exponential-function|지수함수]]의 덧셈 법칙에 의해 식이 성립한다.

(i) $\mathbb{R}^n$에서 $z$를 $Qz$로 보내는 사상을 $S$라 하자. [[orthogonal-matrix|직교행렬]]의 (2)의 (다)에 의해 $S$는 역사상이 $t$를 $Q^Tt$로 보내는 전단사이다. [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (5)에 의해 $S$는 그 항목의 가정을 만족하고, $Q^T$도 직교행렬이므로 [[orthogonal-matrix|직교행렬]]의 (4), (5)에 의해 $|\det Q^T| = 1$이다. 따라서 통계량 (4)에 의해 밀도 $\varphi^{(n)}$에 관한 $S$의 밀도로 $\varphi^{(n)}(Q^Tt)$를 잡을 수 있고, $\lVert Q^Tt \rVert = \lVert t \rVert$이므로 이것은 $\varphi^{(n)}(t)$이다. 감마 (2)를 $M = \emptyset$으로 쓰면 $S \circ Z$의 밀도도 $\varphi^{(n)}$이다. 감마 (1)의 (ii)에 의해 $S$는 되돌림 조건을 만족하고, (iv)에 의해 $S \circ Z$도 그렇다.

(ii) [[orthonormal-basis-exists|정규직교 기저의 존재]]의 (2)에 의해 $u_1, \dots, u_r$에 벡터를 더해 $\mathbb{R}^n$의 정규직교 기저 $u_1, \dots, u_n$을 만들 수 있다. $u_j$를 $j$번째 행으로 하는 행렬 $Q$는 [[orthogonal-matrix|직교행렬]]의 (2)의 (바)에 의해 직교행렬이고, $QZ$의 $j$번째 성분은 $\langle Z, u_j \rangle$이다. (i)에 의해 $QZ$의 밀도는 $\varphi^{(n)} = \varphi \otimes \cdots \otimes \varphi$이므로 $n$개의 성분은 밀도의 뜻으로 독립이고, 독립 (2)의 (i)에 의해 모두 $\varphi$를 밀도로 가진다. 독립 (2)의 (iii)에 의해 처음 $r$개도 독립이다.

**(4)의 증명.** 독립 (2)의 (i)에 의해 $q = \varphi_{\mu_1,\sigma_1^2} \otimes \cdots \otimes \varphi_{\mu_n,\sigma_n^2}$는 $(X_1, \dots, X_n)$의 밀도이다. 감마 (2)에 의해, 표본공간이 $\mathbb{R}^n$이고 밀도가 $q$이며 $X_i(x) = x_i$인 경우에 보이면 된다. $q$는 연속이고 모든 값이 양수이다. $Z_i = (X_i - \mu_i)/\sigma_i$라 하면 독립 (5)의 (i), (3)의 (ii)와 이 항목의 (2)에 의해 $Z_1, \dots, Z_n$은 밀도의 뜻으로 독립이고 모두 $\varphi$를 밀도로 가진다. 곧 $Z = (Z_1, \dots, Z_n)$의 밀도는 $\varphi^{(n)}$이고, 감마 (1)의 (i)에 의해 $Z$는 되돌림 조건을 만족한다.

$s = \sqrt{a_1^2\sigma_1^2 + \cdots + a_n^2\sigma_n^2}$로 두자. $a_i$가 모두 $0$은 아니므로 $s > 0$이고, $i$번째 성분이 $a_i\sigma_i/s$인 벡터 $u$는 $\lVert u \rVert = 1$을 만족한다. (3)의 (ii)를 $r = 1$로 쓰면 $\langle Z, u \rangle$는 $N(0, 1)$을 따른다. 그런데
$$
\begin{aligned}
&a_1X_1 + \cdots + a_nX_n + b \\
&\quad = s\,\langle Z, u \rangle + \sum_{i=1}^{n} a_i\mu_i + b
\end{aligned}
$$
이므로 (2)에 의해 결론이 성립한다. 표본평균은 $a_i = 1/n$, $b = 0$인 경우이고, 이때 표본공간은 $\mathbb{R}^n$이며 $(X_1, \dots, X_n)$은 항등사상이다.

**(5)의 증명.** (4)의 증명처럼 표본공간이 $\mathbb{R}^n$이고 $X_i(x) = x_i$인 경우에 보이면 된다. (4)의 증명의 $Z$에 대하여 $X = \sigma Z + m$이므로 $QX = \sigma QZ + Qm$이다. (3)의 (i)에 의해 $QZ$의 밀도는 $\varphi^{(n)}$이므로 그 성분은 밀도의 뜻으로 독립이고 모두 $N(0, 1)$을 따른다. $QX$의 $j$번째 성분은 $QZ$의 $j$번째 성분에 $\sigma$를 곱하고 $(Qm)_j$를 더한 것이므로, 표본공간의 밀도가 연속이고 모든 값이 양수인 경우의 독립 (3)의 (ii)와 (2)에 의해 결론이 성립한다.

마지막 문장은 감마 (1)의 (i)과 (ii)이다. 독립이라는 가정에 의해 $(X_1, \dots, X_n)$은 밀도를 가진다.
:::

## 예시와 반례

:::example[두 정규 통계량의 차]
$X$와 $Y$가 밀도의 뜻으로 독립이고 각각 $N(1, 4)$, $N(3, 5)$를 따르며 표본공간의 밀도가 연속이고 양수라 합시다. (4)에 의해 $X - Y$는 $N(-2, 9)$를 따릅니다. 분산은 빼는 것이 아니라 더합니다. 따라서 $X$가 $Y$보다 클 확률은
$$
\begin{aligned}
P(X - Y > 0) &= 1 - \Phi\Bigl(\frac{0 + 2}{3}\Bigr) \\
&= \Phi(-2/3)
\end{aligned}
$$
입니다.
:::

:::example[45도 돌린 좌표]
$Z_1$, $Z_2$가 $\varphi$에서 뽑은 크기 $2$인 표본이면, $\mathbb{R}^2$의 정규직교 열 $(1, 1)/\sqrt{2}$, $(1, -1)/\sqrt{2}$에 (3)의 (ii)를 써서 $(Z_1 + Z_2)/\sqrt{2}$와 $(Z_1 - Z_2)/\sqrt{2}$가 밀도의 뜻으로 독립이고 둘 다 $N(0, 1)$을 따른다는 것을 압니다. 같은 두 수로 만든 합과 차가 독립이라는 것은 다른 밀도에서는 성립하지 않을 수 있습니다. $\gamma_{1,1}$에서 뽑은 표본이라면 합이 $1$보다 작을 때 차의 절댓값도 $1$보다 작습니다. 합이 $1$보다 작을 확률과 차의 절댓값이 $1$보다 클 확률은 모두 양수이므로 합과 차는 독립이 아닙니다.
:::

:::counterexample[독립이 아닌 두 정규 통계량]
$X$가 $N(0, 1)$을 따르고 $Y = -X$라 합시다. (2)에 의해 $Y$도 $N(0, 1)$을 따르지만 $X + Y$는 상수 $0$이고, 상수함수에는 밀도가 없으므로 정규분포를 따르지 않습니다. 각각이 정규분포를 따른다는 것만으로는 합에 대해 아무것도 말할 수 없습니다.
:::

:::counterexample[분산이 다를 때의 회전]
$X_1$, $X_2$가 밀도의 뜻으로 독립이고 각각 $N(0, 1)$, $N(0, 4)$를 따른다고 합시다. $X_1 + X_2$와 $X_1 - X_2$는 (4)에 의해 각각 정규분포를 따르지만, 둘의 공분산은 $1 - 4 = -3$이므로 독립이 아닙니다. (5)에서 분산이 같다는 가정은 뺄 수 없습니다.
:::

## 확인 질문

:::check[$T$가 $N(\mu, \sigma^2)$를 따를 때 $P(|T - \mu| \le \sigma)$는 μ 와 σ 에 따라 달라지나요?]
달라지지 않습니다. $(T - \mu)/\sigma$가 $N(0, 1)$을 따르므로 언제나 $\Phi(1) - \Phi(-1) = 2\Phi(1) - 1$입니다.
:::

:::check[(4)에서 계수가 모두 0 인 경우를 왜 빼나요?]
그때 일차결합은 상수 $b$입니다. 상수함수는 한 점 $b$의 확률이 $1$인데, 밀도를 가지는 통계량은 한 점의 확률이 $0$입니다. 식의 분산 자리도 $0$이 되어 정규분포의 정의에 들지 않습니다.
:::
