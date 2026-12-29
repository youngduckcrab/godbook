---
title: 정규표본의 표본평균과 표본분산
title_en: The Sample Mean and Sample Variance of a Normal Sample
aliases: [정규표본 정리, 스튜던트화한 평균, "표본평균과 표본분산의 독립", normal sample theorem, "independence of sample mean and sample variance", studentized mean]
kind: theorem
field: probability
msc: ["62E15", "60E05"]
level: undergrad
summary: "정규분포에서 뽑은 크기 n 인 표본의 표본평균과 표본분산이 독립이고, 표본평균은 정규분포를, 표본분산에 알맞은 상수를 곱한 것은 자유도 n − 1 인 카이제곱분포를 따른다는 것을 직교변환으로 증명한다. 이것에서 표준편차를 표본표준편차로 바꾼 비가 자유도 n − 1 인 t분포를 따른다는 것과, 표본분산의 분산과 표본표준편차의 기댓값이 나온다."
requires: [probability-density-on-an-open-set, expectation-with-respect-to-a-density, independence-and-samples-with-densities, integral-on-an-open-set, gamma-and-beta-densities, normal-distribution, chi-squared-distribution, student-t-and-f-distributions, gamma-function, orthonormal-basis-exists]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "16.2절 Normal Sampling Theory, Theorem 16.5 와 그 증명 (p.132); 3.3절, Example 3.18 (p.20); 3.4.3절 (p.22); 7.2절, Theorem 7.9 의 3번 (p.56); 7.3절 Worked Examples, Example 7.15 (p.58); 8.3절, Example 8.13 (p.66); 10.3절, Example 10.14 (p.79)"
    checked: original
    note: "출처 Theorem 16.5 는 표본평균의 분포, 표본평균과 표본분산의 독립, 표본분산의 카이제곱분포, t 통계량의 분포를 차례로 적는다. 독립이 2번, 카이제곱분포가 3번이어서 이 항목의 (2), (3)과는 순서가 다르다. 독립은 바수의 정리로(Example 10.14 에도 있다), 카이제곱분포는 제곱합의 분해와 적률생성함수로 증명한다. 이 항목은 둘을 직교변환 한 번으로 함께 증명한다. (5)의 표본분산의 분산은 출처의 Example 7.15 가 가장 좋은 나누는 수를 구할 때 쓰는 값이고, Theorem 7.9 의 3번(p.56)과 Example 8.13(p.66)에도 있다. Example 3.18(p.20)은 표본표준편차의 기댓값이 σ 보다 작다는 것을 옌센 부등식으로 보이고, 3.4.3절(p.22)은 그 비 c₄(n) 을 다룬다. (5)의 (ii)와 예시 '표본표준편차의 치우침'이 이것이다."
  - ref: statproofbook
    loc: "Proof: norm-chi2, norm-t"
    checked: original
    note: "출처 norm-chi2 는 표본분산이 카이제곱분포를 따른다는 것을 코크란의 정리로 증명하고, norm-t 는 그것으로 비가 자유도 n − 1 인 t분포를 따른다는 것을 보인다. (4)의 증명은 norm-t 와 같은 비로 쓴다."
  - ref: kolesar-eco517-lecture-notes
    loc: "3강 2절, Theorem 1 과 그 증명, Digression (p.9)"
    checked: original
    note: "Theorem 1 은 정규표본의 표본평균과 표본분산에 관한 같은 정리이다. 독립은 결합정규이고 공분산이 0 이라는 것으로 증명하며, 카이제곱분포의 증명은 과제로 남긴다. Digression 은 t 통계량을 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
밀도와 사건은 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 것이고, 기댓값과 분산은 [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 것이며, 밀도의 뜻으로 독립과 표본은 [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 것이다. 뺄 수 있는 집합은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이고, 감마밀도 $\gamma_{a,\lambda}$와 되돌림 조건은 [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 것이다. $N(\mu, \sigma^2)$, $\chi^2_k$, $t_k$를 따른다는 것은 차례로 [[normal-distribution|정규분포]], [[chi-squared-distribution|카이제곱분포]], [[student-t-and-f-distributions|t분포와 F분포]]의 것이고, $\Gamma$는 [[gamma-function|감마함수]]이다.

$n \ge 2$는 정수이고, $\mu$는 실수, $\sigma$는 양의 실수이다. $U$는 유클리드 공간의 공집합이 아닌 열린집합이고 $p$는 $U$ 위의 밀도이다. $X_1, \dots, X_n : U \to \mathbb{R}$는 밀도의 뜻으로 독립이고 모두 $N(\mu, \sigma^2)$를 따르며 $(X_1, \dots, X_n)$은 되돌림 조건을 만족한다고 하자. 정규밀도 $\varphi_{\mu,\sigma^2}$에서 뽑은 크기 $n$인 표본이 그 한 경우이다($U = \mathbb{R}^n$이고 $(X_1, \dots, X_n)$은 항등사상이다).
$$
\begin{aligned}
\overline{X}_n &= \frac{1}{n}\sum_{i=1}^{n} X_i, \\
V_n &= \frac{1}{n-1}\sum_{i=1}^{n} (X_i - \overline{X}_n)^2
\end{aligned}
$$
로 두고 각각 **표본평균**, **표본분산**(sample variance)이라 한다. $n = 1$이면 표본분산을 정하지 않는다. $N = \{V_n = 0\}$으로 둔다. 이것은 $X_1, \dots, X_n$의 값이 모두 같은 점 전체의 집합이다.

다음이 성립한다.

1. (표본평균) $\overline{X}_n$은 $N(\mu, \sigma^2/n)$을 따른다.
2. (표본분산) $N$은 $U$에서 뺄 수 있는 집합이고, $U - N$ 위에서 $(n-1)V_n/\sigma^2$은 $\chi^2_{n-1}$을 따른다. 곧 $V_n$은 $a = (n-1)/2$, $\lambda = (n-1)/(2\sigma^2)$인 감마밀도 $\gamma_{a,\lambda}$를 밀도로 가진다.
3. (독립) $U - N$ 위에서 $\overline{X}_n$과 $V_n$은 밀도의 뜻으로 독립이다.
4. (스튜던트의 비) $U - N$ 위에서
   $$
   \frac{\overline{X}_n - \mu}{\sqrt{V_n/n}}
   $$
   은 $t_{n-1}$을 따른다. 이 분포는 $\mu$와 $\sigma$에 따르지 않는다.
5. (표본분산의 적률)
   - (i) $\mathbb{E}_p(V_n) = \sigma^2$이고
     $$
     \operatorname{Var}_p(V_n) = \frac{2\sigma^4}{n-1}
     $$
     이다.
   - (ii) 표본표준편차 $\sqrt{V_n}$의 기댓값은
     $$
     \begin{aligned}
     &\mathbb{E}_p(\sqrt{V_n}) \\
     &\quad = \sigma\sqrt{\frac{2}{n-1}} \\
     &\qquad \cdot \frac{\Gamma(n/2)}{\Gamma((n-1)/2)}
     \end{aligned}
     $$
     이고, 이것은 $\sigma$보다 작다.
:::

:::english
Densities and events are those of the entry on probability densities on an open set, expectations and variances those of the entry on expectation with respect to a density, and independence with densities and samples those of the entry on independence with densities. Negligible relatively closed subsets are those of the entry on the integral on an open set; gamma densities $\gamma_{a,\lambda}$ and the pull-back condition are those of the entry on gamma and beta densities. Following $N(\mu, \sigma^2)$, $\chi^2_k$ and $t_k$ are those of the entries on the normal distribution, the chi-squared distribution, and the t- and F-distributions respectively, and $\Gamma$ is the gamma function.

Let $n \ge 2$ be an integer, $\mu$ a real and $\sigma$ a positive real. Let $U$ be a nonempty open subset of a Euclidean space and $p$ a density on $U$. Let $X_1, \dots, X_n : U \to \mathbb{R}$ be independent with densities, all following $N(\mu, \sigma^2)$, and let $(X_1, \dots, X_n)$ satisfy the pull-back condition. A sample of size $n$ from the normal density $\varphi_{\mu,\sigma^2}$ is one such case ($U = \mathbb{R}^n$ and $(X_1, \dots, X_n)$ is the identity map). Put
$$
\begin{aligned}
\overline{X}_n &= \frac{1}{n}\sum_{i=1}^{n} X_i, \\
V_n &= \frac{1}{n-1}\sum_{i=1}^{n} (X_i - \overline{X}_n)^2
\end{aligned}
$$
and call them the **sample mean** and the **sample variance** respectively. The sample variance is not defined for $n = 1$. Put $N = \{V_n = 0\}$. This is the set of all points at which $X_1, \dots, X_n$ take the same value.

The following hold.

1. (Sample mean) $\overline{X}_n$ follows $N(\mu, \sigma^2/n)$.
2. (Sample variance) $N$ is a negligible relatively closed subset of $U$, and on $U - N$ the statistic $(n-1)V_n/\sigma^2$ follows $\chi^2_{n-1}$. That is, $V_n$ has as density the gamma density $\gamma_{a,\lambda}$ with $a = (n-1)/2$ and $\lambda = (n-1)/(2\sigma^2)$.
3. (Independence) On $U - N$, $\overline{X}_n$ and $V_n$ are independent with densities.
4. (Student's ratio) On $U - N$,
   $$
   \frac{\overline{X}_n - \mu}{\sqrt{V_n/n}}
   $$
   follows $t_{n-1}$. This distribution does not depend on $\mu$ and $\sigma$.
5. (Moments of the sample variance)
   - (i) $\mathbb{E}_p(V_n) = \sigma^2$ and
     $$
     \operatorname{Var}_p(V_n) = \frac{2\sigma^4}{n-1}.
     $$
   - (ii) The expectation of the sample standard deviation $\sqrt{V_n}$ is
     $$
     \begin{aligned}
     &\mathbb{E}_p(\sqrt{V_n}) \\
     &\quad = \sigma\sqrt{\frac{2}{n-1}} \\
     &\qquad \cdot \frac{\Gamma(n/2)}{\Gamma((n-1)/2)},
     \end{aligned}
     $$
     and this is less than $\sigma$.
:::

## 직관

표본 $(X_1, \dots, X_n)$을 $\mathbb{R}^n$의 점 하나로 봅시다. 모든 성분이 같은 벡터들이 이루는 직선으로 이 점을 직교사영하면 모든 성분이 $\overline{X}_n$인 벡터가 나옵니다. 남은 부분의 성분이 $X_i - \overline{X}_n$이고, 그 길이의 제곱이 $(n-1)V_n$입니다. 곧 표본평균은 한 방향의 좌표이고, 표본분산은 그 방향과 직교하는 $n - 1$차원 부분의 길이만 봅니다.

표준정규 표본의 밀도는 회전해도 그대로이므로, 서로 직교하는 방향의 좌표들은 독립입니다. 그래서 표본평균과 표본분산이 독립이고, 자유도는 남은 차원의 수 $n - 1$입니다. 같은 자료로 계산한 두 수가 독립이라는 것은 뜻밖이지만, 이 그림에서는 직교한다는 말과 같습니다.

(4)의 비에서는 모르는 $\sigma$가 분자와 분모에서 약분됩니다. 자료만으로 분모를 계산할 수 있으므로 $\sigma$를 몰라도 $\mu$에 대해 말할 수 있고, 그 대가로 정규분포보다 꼬리가 두꺼운 t분포를 씁니다.

## 증명

:::idea
표준화한 표본 $Z$를, 첫 벡터가 $(1/\sqrt{n}, \dots, 1/\sqrt{n})$인 정규직교 기저의 좌표로 나눈다. 첫 좌표가 표본평균을, 나머지 좌표의 제곱합이 표본분산을 준다.
:::

:::hint
$u_1 = (1/\sqrt{n}, \dots, 1/\sqrt{n})$이면 $\langle Z, u_1 \rangle u_1$의 성분은 무엇인가?
:::

:::proof
[[gamma-and-beta-densities|감마밀도와 베타밀도]]의 (n)을 "감마 (n)", [[normal-distribution|정규분포]]의 (n)을 "정규 (n)", [[chi-squared-distribution|카이제곱분포]]의 (n)을 "카이제곱 (n)", [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 (n)을 "독립 (n)", [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 (n)을 "기댓값 (n)"이라 부른다.

**표본공간을 바꾸기.** $M$을 $\mathbb{R}^n$에서 모든 성분이 같은 점 전체의 집합이라 하자. $V_n = 0$인 것은 정확히 모든 $i$에서 $X_i = \overline{X}_n$일 때이므로 $N = \{(X_1, \dots, X_n) \in M\}$이다. $\overline{X}_n$, $V_n$과 (4)의 비는 모두 $(X_1, \dots, X_n)$의 연속함수이다. 독립 (2)의 (i)에 의해 $q = \varphi_{\mu,\sigma^2} \otimes \cdots \otimes \varphi_{\mu,\sigma^2}$는 $(X_1, \dots, X_n)$의 밀도이므로, 감마 (2)에 의해 $U = \mathbb{R}^n$, $p = q$, $X_i(x) = x_i$인 경우에 (2)–(4)를 보이면 된다. $M$이 $\mathbb{R}^n$에서 뺄 수 있는 집합이라는 것은 아래 (2)의 증명에서 보인다. (3)은 두 통계량을 이어 붙인 $(\overline{X}_n, V_n)$의 밀도에 대한 말이므로 이 사상에 감마 (2)를 쓰면 함께 옮겨진다. 아래의 (2)–(4)에서는 이 경우만 다룬다. $q$는 연속이고 모든 값이 양수이므로, 감마 (1)의 (i)에 의해 밀도를 가지는 연속인 통계량은 모두 되돌림 조건을 만족한다. 뺄 수 있는 집합을 뺀 곳에서도 같다.

**(1)의 증명.** 정규 (4)에서 $a_i = 1/n$, $b = 0$인 경우이다.

**(2)와 (3)의 증명.** $Z_i = (X_i - \mu)/\sigma$라 하면 정규 (2)와 독립 (3)의 (ii)에 의해 $Z = (Z_1, \dots, Z_n)$의 밀도는 $\varphi^{(n)}$이다. $u_1$을 모든 성분이 $1/\sqrt{n}$인 벡터라 하면 $\lVert u_1 \rVert = 1$이다. [[orthonormal-basis-exists|정규직교 기저의 존재]]의 (2)에 의해 $u_1$에 벡터를 더해 $\mathbb{R}^n$의 정규직교 기저 $u_1, \dots, u_n$을 만들 수 있다. $\overline{Z} = (Z_1 + \cdots + Z_n)/n$이라 하면 $\langle Z, u_1 \rangle = \sqrt{n}\,\overline{Z}$이고, $\langle Z, u_1 \rangle u_1$의 모든 성분은 $\overline{Z}$이다. $\overline{Z} = (\overline{X}_n - \mu)/\sigma$이므로
$$
\begin{aligned}
A &= \langle Z, u_1 \rangle = \frac{\sqrt{n}\,(\overline{X}_n - \mu)}{\sigma}, \\
Y &= \lVert Z - \langle Z, u_1 \rangle u_1 \rVert^2 \\
&= \sum_{i=1}^{n} (Z_i - \overline{Z})^2 = \frac{(n-1)V_n}{\sigma^2}
\end{aligned}
$$
이다. 카이제곱 (5)를 $r = 1$, $j_0 = 1$로 쓰면, $\{Y = 0\} = N$은 뺄 수 있는 집합이고, 그 밖에서 $A$와 $Y$는 밀도의 뜻으로 독립이며, $A$는 $N(0, 1)$을, $Y$는 $\chi^2_{n-1}$을 따른다. $V_n = \sigma^2Y/(n-1)$이므로 감마 (5)에 의해 $V_n$의 밀도의 모양은 $(n-1)/2$이고 비율은 $(n-1)/(2\sigma^2)$이다. $\overline{X}_n$은 $A$의 일차함수이고 $V_n$은 $Y$의 양의 상수배이므로 독립 (3)의 (ii)에 의해 둘은 밀도의 뜻으로 독립이다. $q$가 연속이고 양수이므로 그 사건 가정은 저절로 성립한다.

**(4)의 증명.** $U - N$에서 $(A, Y)$는 밀도를 가지므로 되돌림 조건을 만족한다. 따라서 [[student-t-and-f-distributions|t분포와 F분포]]의 (2)에 의해
$$
\begin{aligned}
\frac{A}{\sqrt{Y/(n-1)}} &= \frac{\sqrt{n}\,(\overline{X}_n - \mu)/\sigma}{\sqrt{V_n}/\sigma} \\
&= \frac{\overline{X}_n - \mu}{\sqrt{V_n/n}}
\end{aligned}
$$
은 $t_{n-1}$을 따른다.

**(5)의 증명.** 일반의 $U$로 돌아간다. $V_n$과 $\sqrt{V_n}$은 $U$에서 연속이고, 기댓값 (2)의 (iii)에 의해 $N$을 빼고 계산해도 된다. (2)에 의해 $Y = (n-1)V_n/\sigma^2$은 $\chi^2_{n-1}$을 따르므로 카이제곱 (1)에 의해 $\mathbb{E}_p(Y) = n - 1$, $\operatorname{Var}_p(Y) = 2(n-1)$이다. 따라서 $\mathbb{E}_p(V_n) = \sigma^2$이고, 기댓값 (3)의 (ii)에 의해
$$
\begin{aligned}
\operatorname{Var}_p(V_n) &= \frac{\sigma^4}{(n-1)^2} \cdot 2(n-1) \\
&= \frac{2\sigma^4}{n-1}
\end{aligned}
$$
이다. $\sqrt{V_n} = \sigma\sqrt{Y/(n-1)}$이고, 카이제곱 (1)을 지수 $1/2$로 쓰면 $\mathbb{E}_p(\sqrt{Y}) = \sqrt{2}\,\Gamma(n/2)/\Gamma((n-1)/2)$이므로 (ii)의 식이 성립한다.

기댓값 (3)의 (i)에 의해 $\operatorname{Var}_p(\sqrt{V_n}) = \sigma^2 - \mathbb{E}_p(\sqrt{V_n})^2 \ge 0$이므로 $\mathbb{E}_p(\sqrt{V_n}) \le \sigma$이다. 등호가 성립한다고 하자. 이 분산은 $V_n$의 밀도 $\gamma_{a,\lambda}$에 관한, $v$에서의 값이 $\sqrt{v}$인 함수의 분산과 같으므로, 그 분산이 $0$이다. $\gamma_{a,\lambda}$는 연속이고 모든 값이 양수이므로 기댓값 (4)에 의해 $\sqrt{v}$는 $(0, \infty)$에서 상수여야 하는데, 그렇지 않다. 따라서 $\mathbb{E}_p(\sqrt{V_n}) < \sigma$이다.
:::

## 예시와 반례

:::example[크기 3 인 표본]
$n = 3$이면 $V_3/\sigma^2$은 $\chi^2_2$를 따르는 것의 절반이므로 비율이 $1$인 지수밀도 $\gamma_{1,1}$을 밀도로 가집니다. 따라서 양수 $c$에서 $V_3 > c\sigma^2$일 확률은 $e^{-c}$입니다. 표본분산이 $\sigma^2$의 $1/10$보다 작을 확률은 $1 - e^{-1/10}$으로 약 $0.095$이고, 세 배보다 클 확률은 $e^{-3}$으로 약 $0.050$입니다. 표본 세 개로 분산을 어림하면 크게 틀리는 일이 드물지 않습니다.
:::

:::example[표본표준편차의 치우침]
$n = 2$이면 (5)의 (ii)는 $\mathbb{E}(\sqrt{V_2}) = \sigma\sqrt{2}\,\Gamma(1)/\Gamma(1/2) = \sigma\sqrt{2/\pi}$이고 약 $0.80\sigma$입니다. $V_2$의 기댓값은 정확히 $\sigma^2$이지만 제곱근의 기댓값은 $\sigma$보다 작습니다. $n = 3$이면 $\Gamma(3/2)/\Gamma(1) = \sqrt{\pi}/2$이므로 약 $0.89\sigma$입니다.
:::

:::counterexample[뺀 상수가 다를 때]
(2)에서 $\overline{X}_n$ 대신 실제 평균 $\mu$를 쓰면 $\sum_{i=1}^{n} (X_i - \mu)^2/\sigma^2$은 [[chi-squared-distribution|카이제곱분포]]의 (3)에 의해 $\chi^2_n$을 따릅니다. 이 제곱합은 표본평균과 독립이 아닙니다. $Z$의 말로 쓰면 이것은 $A^2 + Y$이고, $A^2$과의 공분산이 $\operatorname{Var}(A^2) = 2$로 $0$이 아니기 때문입니다. 자유도가 하나 줄고 독립이 생기는 것은 표본평균을 뺐기 때문입니다.
:::

## 확인 질문

:::check[$\overline{X}_n$과 $X_1 - \overline{X}_n$은 독립인가요?]
그렇습니다. $X_1 - \overline{X}_n$은 $Z - \langle Z, u_1 \rangle u_1$의 첫 성분에 $\sigma$를 곱한 것이어서 $\langle Z, u_2 \rangle, \dots, \langle Z, u_n \rangle$만의 일차결합이고, 이 좌표들은 $\langle Z, u_1 \rangle$과 독립입니다.
:::

:::check[(4)에서 분모의 $V_n$을 $\sigma^2$으로 바꾸면 어떤 분포를 따르나요?]
$N(0, 1)$입니다. (1)에서 표준화한 것입니다. $\sigma$를 알면 이것을 쓰면 되고, 모르면 (4)를 씁니다.
:::
