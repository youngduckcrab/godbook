---
title: t분포와 F분포
title_en: Student's t-Distribution and the F-Distribution
aliases: [스튜던트 t분포, 스튜던트의 t, 코시밀도, "정규 통계량과 카이제곱 통계량의 비", "Student's t-distribution", t-distribution, F-distribution, Fisher–Snedecor distribution, Cauchy density]
kind: theorem
field: probability
msc: ["60E05", "62E15"]
level: undergrad
summary: "표준정규 통계량을 독립인 카이제곱 통계량의 제곱근으로 나눈 비와, 독립인 두 카이제곱 통계량의 비의 밀도를 구한다. 앞의 것이 자유도 k 인 t분포, 뒤의 것이 F분포이다. t 의 제곱이 F분포를 따른다는 것과 F분포와 베타밀도의 관계를 보이고, 적률이 유한한 범위와 값을 적는다. 자유도 1 의 t분포는 평균이 없고 자유도 2 의 t분포는 분산이 없다."
requires: [probability-density-on-an-open-set, expectation-with-respect-to-a-density, density-of-a-statistic, independence-and-samples-with-densities, integral-on-an-open-set, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, continuously-differentiable-map, determinant, gamma-and-beta-densities, normal-distribution, chi-squared-distribution, standard-normal-density, gamma-function, gamma-of-one-half, derivative-and-monotonicity]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "16.1절, Definition 16.4 의 2번과 3번, 그 뒤 문장 (p.131–132); 4.2절 Remark 4.11 (p.27); 4.3절 Worked Examples, Example 4.17 (p.28), Example 4.19 (p.29); 4.7절 Exercise 4.2 (p.33)와 그 풀이 (p.223); 3.3절, Example 3.16 (p.20); 3.5절, Remark 3.21 (p.22); 5.6.3절 (p.39); 6.5절, Example 6.20 (p.48)"
    checked: original
    note: "출처 Definition 16.4 는 t분포를 표준정규 통계량과, 그것과 독립인 카이제곱 통계량을 자유도로 나눈 것의 제곱근의 비로, F분포를 독립인 두 카이제곱 통계량을 각각 자유도로 나눈 것의 비로 정의하고, 밀도는 4장의 야코비 행렬식 방법으로 구한다고 적는다. t분포의 밀도를 구하는 것은 Exercise 4.2 이고, 그 풀이는 V 를 보조 변수로 남기고 감마 적분을 쓴다. (2)의 증명은 같은 계산에 단면 조건의 확인을 더한 것이다. 이 항목은 두 분포를 밀도로 정의한다. Example 4.19 는 두 표준정규 통계량의 비가 코시밀도를 가지고 그것이 자유도 1 의 t분포라는 것을, Example 3.16 은 코시밀도에 평균이 없다는 것을 보인다. 여기서는 (5)와 (6)의 자유도 1 인 경우이고, 앞의 것은 예시 '두 정규 통계량의 비'와 같은 대상이다. Remark 3.21(p.22)은 자유도 ν 의 t분포에 ν 보다 작은 차수의 적률만 있다고 적으며, (5)의 (ii)와 닿는다. Example 6.20(p.48)은 코시표본의 표본평균이 다시 코시라는 것을 특성함수로 보이고 5.6.3절(p.39)은 그것을 모의실험으로 보며, 반례 '평균이 없는 분포의 표본평균'과 같은 대상이다."
  - ref: statproofbook
    loc: "Definition: t-distribution (D/t), F-distribution (D/f); Proof: t-pdf, f-pdf, beta-f, beta-chi2"
    checked: original
    note: "출처 t-pdf 는 분모의 카이제곱 변수를 보조 변수로 남기는 변환을 하고 감마 적분으로 그것을 적분해 없앤다. f-pdf 도 같은 방법으로 F분포의 밀도를 구하지만, 이 항목의 (3)은 감마밀도와 베타밀도의 항목에서 얻은 비 V₁/(V₁+V₂) 의 베타밀도를 한 변수의 변환으로 옮긴다. (4)에서 F분포를 베타밀도로 옮기는 식은 beta-f 의 것이다. 비 V₁/(V₁+V₂) 가 베타분포를 따른다는 것은 beta-chi2 에도 있고, 거기서는 V₂ 를 보조 변수로 둔 변환으로 증명한다."
  - ref: kolesar-eco517-lecture-notes
    loc: "1강 5.2절의 Student t, F (p.14–15)"
    checked: original
    note: "t분포는 자유도가 1 보다 크면 평균이 0, 2 보다 크면 분산이 k/(k − 2)이고 자유도 1 이면 평균이 없는 코시분포라는 것과, T² 이 F(1, k), 1/T² 이 F(k, 1) 을 따른다는 것을 증명 없이 적는다. (4)–(6)에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
베타 함수 $\operatorname{Beta}(a, b)$, 베타밀도 $\beta_{a,b}$, 되돌림 조건은 [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 것이고, 감마함수 $\Gamma$는 [[gamma-function|감마함수]]의 것이다. $N(0, 1)$을 따른다는 것은 [[normal-distribution|정규분포]]의 것이고, $\chi^2_k$를 따른다는 것은 [[chi-squared-distribution|카이제곱분포]]의 것이다. 밀도와 확률은 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 것이고, 기댓값과 분산은 [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 것이며, 통계량의 밀도는 [[density-of-a-statistic|연속인 통계량의 밀도]]의 것이다. 밀도의 뜻으로 독립은 [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 것이고, 뺄 수 있는 집합은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이다. $k$, $a$, $b$는 자연수이고, $U$는 유클리드 공간의 공집합이 아닌 열린집합이며, $p$는 $U$ 위의 밀도이다.

**t분포.** 실수 $x$에 대하여
$$
f_k(x) = \frac{\Gamma\bigl(\frac{k+1}{2}\bigr)}{\sqrt{k\pi}\;\Gamma\bigl(\frac{k}{2}\bigr)}\Bigl(1 + \frac{x^2}{k}\Bigr)^{-(k+1)/2}
$$
로 정한 함수를 $f_k : \mathbb{R} \to \mathbb{R}$라 하자. 연속인 $T : U \to \mathbb{R}$가 $f_k$를 밀도로 가질 때 $T$가 ($p$에 관해) 자유도가 $k$인 **t분포**(Student's t-distribution) $t_k$를 **따른다**고 한다.

**F분포.** 양의 실수 $x$에 대하여
$$
\begin{aligned}
f_{a,b}(x) &= \frac{(a/b)^{a/2}}{\operatorname{Beta}(a/2, b/2)}\,x^{a/2-1} \\
&\quad \cdot \Bigl(1 + \frac{ax}{b}\Bigr)^{-(a+b)/2}
\end{aligned}
$$
로 정한 함수를 $f_{a,b} : (0, \infty) \to \mathbb{R}$라 하자. 연속인 $T : U \to (0, \infty)$가 $f_{a,b}$를 밀도로 가질 때 $T$가 ($p$에 관해) 자유도가 $a$, $b$인 **F분포**(F-distribution) $F_{a,b}$를 **따른다**고 한다.

$T$가 $U$에서 뺄 수 있는 집합 $N$ 밖에서만 정해진 연속인 사상이면 두 말을 모두 밀도 $p|_{U-N}$에 관한 것으로 읽는다. 다음이 성립한다.

1. (밀도) $f_k$는 $\mathbb{R}$ 위의 밀도이고 $f_{a,b}$는 $(0, \infty)$ 위의 밀도이며, 둘 다 연속이고 모든 값이 양수이다. $f_k(-x) = f_k(x)$이고, $|x| < |y|$이면 $f_k(y) < f_k(x)$이다. 또
   $$
   \begin{aligned}
   f_k(x) &= \frac{1}{\sqrt{k}\,\operatorname{Beta}(1/2, k/2)} \\
   &\quad \cdot \Bigl(1 + \frac{x^2}{k}\Bigr)^{-(k+1)/2}
   \end{aligned}
   $$
   이다.
2. (정규와 카이제곱의 비) $Z : U \to \mathbb{R}$와 $V : U \to (0, \infty)$가 밀도의 뜻으로 독립이고 $Z$는 $N(0, 1)$을, $V$는 $\chi^2_k$를 따르며 $(Z, V)$가 되돌림 조건을 만족하면
   $$
   \frac{Z}{\sqrt{V/k}}
   $$
   는 $t_k$를 따른다.
3. (두 카이제곱의 비) $V_1, V_2 : U \to (0, \infty)$가 밀도의 뜻으로 독립이고 $V_1$은 $\chi^2_a$를, $V_2$는 $\chi^2_b$를 따르며 $(V_1, V_2)$가 되돌림 조건을 만족하면
   $$
   \frac{V_1/a}{V_2/b}
   $$
   는 $F_{a,b}$를 따른다.
4. (두 분포 사이의 관계)
   - (i) $T : U \to \mathbb{R}$가 $t_k$를 따르면 $-T$도 $t_k$를 따르고 $P_p(T \le 0) = 1/2$이다. 또 $T$가 되돌림 조건을 만족하면 $\{T = 0\}$은 $U$에서 뺄 수 있는 집합이고, $T^2$은 그 밖에서 $F_{1,k}$를 따른다.
   - (ii) $X : U \to (0, \infty)$가 $F_{a,b}$를 따르고 되돌림 조건을 만족하면, $1/X$는 $F_{b,a}$를 따르고 $aX/(b + aX)$는 $\beta_{a/2,b/2}$를 밀도로 가진다.
5. (적률)
   - (i) $X$가 $F_{a,b}$를 따르고 $c$가 실수라 하자. $-a/2 < c < b/2$이면
     $$
     \begin{aligned}
     &\mathbb{E}_p(X^c) \\
     &\quad = \frac{(b/a)^c}{\operatorname{Beta}(a/2, b/2)} \\
     &\quad \cdot \operatorname{Beta}(a/2 + c, b/2 - c)
     \end{aligned}
     $$
     이고 그렇지 않으면 $\mathbb{E}_p(X^c) = \infty$이다. 특히 $X$의 기댓값은 $b \ge 3$이면 $b/(b-2)$이고 $b \le 2$이면 $\infty$이다. $X$의 분산이 있는 것은 정확히 $b \ge 5$일 때이고 그 값은
     $$
     \begin{aligned}
     &\operatorname{Var}_p(X) \\
     &\quad = \frac{2b^2(a+b-2)}{a(b-2)^2(b-4)}
     \end{aligned}
     $$
     이다.
   - (ii) $T$가 $t_k$를 따르고 $c$가 양의 실수라 하자($0^c = 0$으로 읽는다). $c < k$이면
     $$
     \begin{aligned}
     &\mathbb{E}_p(|T|^c) \\
     &\quad = k^{c/2}\,\frac{\operatorname{Beta}\bigl(\frac{1+c}{2}, \frac{k-c}{2}\bigr)}{\operatorname{Beta}\bigl(\frac{1}{2}, \frac{k}{2}\bigr)}
     \end{aligned}
     $$
     이고 $c \ge k$이면 $\mathbb{E}_p(|T|^c) = \infty$이다. 따라서 $k = 1$이면 $T$의 기댓값이 없고, $k \ge 2$이면 $\mathbb{E}_p(T) = 0$이다. $k \le 2$이면 $T$의 분산이 없고, $k \ge 3$이면 $\operatorname{Var}_p(T) = k/(k-2)$이다.
6. (자유도 $1$과 $2$) 모든 실수 $x$에서
   $$
   \begin{aligned}
   f_1(x) &= \frac{1}{\pi(1 + x^2)}, \\
   f_2(x) &= \frac{1}{(2 + x^2)^{3/2}}
   \end{aligned}
   $$
   이다. $f_1$을 **코시밀도**(Cauchy density)라 한다. $T$가 $t_2$를 따르면 모든 실수 $x$에서
   $$
   P_p(T \le x) = \frac{1}{2} + \frac{x}{2\sqrt{2 + x^2}}
   $$
   이다.

(2), (3), (4)의 되돌림 조건은 $p$가 연속이고 모든 값이 양수이면 저절로 성립한다.
:::

:::english
The beta function $\operatorname{Beta}(a, b)$, the beta density $\beta_{a,b}$ and the pull-back condition are those of the entry on gamma and beta densities, and $\Gamma$ is the gamma function. Following $N(0, 1)$ is that of the entry on the normal distribution, and following $\chi^2_k$ that of the entry on the chi-squared distribution. Densities and probabilities are those of the entry on probability densities on an open set, expectations and variances those of the entry on expectation with respect to a density, and the density of a statistic that of the entry on the density of a continuous statistic. Independence with densities is that of its entry, and negligible relatively closed subsets are those of the entry on the integral on an open set. Here $k$, $a$, $b$ are positive integers, $U$ is a nonempty open subset of a Euclidean space, and $p$ is a density on $U$.

**t-distributions.** Let $f_k : \mathbb{R} \to \mathbb{R}$ be the function defined for real $x$ by
$$
f_k(x) = \frac{\Gamma\bigl(\frac{k+1}{2}\bigr)}{\sqrt{k\pi}\;\Gamma\bigl(\frac{k}{2}\bigr)}\Bigl(1 + \frac{x^2}{k}\Bigr)^{-(k+1)/2}.
$$
When a continuous $T : U \to \mathbb{R}$ has density $f_k$, we say that $T$ **follows** (with respect to $p$) **Student's t-distribution** $t_k$ with $k$ degrees of freedom.

**F-distributions.** Let $f_{a,b} : (0, \infty) \to \mathbb{R}$ be the function defined for positive real $x$ by
$$
\begin{aligned}
f_{a,b}(x) &= \frac{(a/b)^{a/2}}{\operatorname{Beta}(a/2, b/2)}\,x^{a/2-1} \\
&\quad \cdot \Bigl(1 + \frac{ax}{b}\Bigr)^{-(a+b)/2}.
\end{aligned}
$$
When a continuous $T : U \to (0, \infty)$ has density $f_{a,b}$, we say that $T$ **follows** (with respect to $p$) the **F-distribution** $F_{a,b}$ with $a$ and $b$ degrees of freedom.

If $T$ is a continuous map defined only off a negligible relatively closed subset $N$ of $U$, both phrases are read with respect to the density $p|_{U-N}$. The following hold.

1. (Densities) $f_k$ is a density on $\mathbb{R}$ and $f_{a,b}$ is a density on $(0, \infty)$; both are continuous with all values positive. We have $f_k(-x) = f_k(x)$, and $f_k(y) < f_k(x)$ if $|x| < |y|$. Moreover
   $$
   \begin{aligned}
   f_k(x) &= \frac{1}{\sqrt{k}\,\operatorname{Beta}(1/2, k/2)} \\
   &\quad \cdot \Bigl(1 + \frac{x^2}{k}\Bigr)^{-(k+1)/2}.
   \end{aligned}
   $$
2. (Ratio of a normal and a chi-squared statistic) If $Z : U \to \mathbb{R}$ and $V : U \to (0, \infty)$ are independent with densities, $Z$ follows $N(0, 1)$, $V$ follows $\chi^2_k$, and $(Z, V)$ satisfies the pull-back condition, then
   $$
   \frac{Z}{\sqrt{V/k}}
   $$
   follows $t_k$.
3. (Ratio of two chi-squared statistics) If $V_1, V_2 : U \to (0, \infty)$ are independent with densities, $V_1$ follows $\chi^2_a$, $V_2$ follows $\chi^2_b$, and $(V_1, V_2)$ satisfies the pull-back condition, then
   $$
   \frac{V_1/a}{V_2/b}
   $$
   follows $F_{a,b}$.
4. (Relations between the two distributions)
   - (i) If $T : U \to \mathbb{R}$ follows $t_k$, then $-T$ also follows $t_k$ and $P_p(T \le 0) = 1/2$. If moreover $T$ satisfies the pull-back condition, then $\{T = 0\}$ is a negligible relatively closed subset of $U$ and, off it, $T^2$ follows $F_{1,k}$.
   - (ii) If $X : U \to (0, \infty)$ follows $F_{a,b}$ and satisfies the pull-back condition, then $1/X$ follows $F_{b,a}$ and $aX/(b + aX)$ has density $\beta_{a/2,b/2}$.
5. (Moments)
   - (i) Let $X$ follow $F_{a,b}$ and let $c$ be a real. If $-a/2 < c < b/2$, then
     $$
     \begin{aligned}
     &\mathbb{E}_p(X^c) \\
     &\quad = \frac{(b/a)^c}{\operatorname{Beta}(a/2, b/2)} \\
     &\quad \cdot \operatorname{Beta}(a/2 + c, b/2 - c),
     \end{aligned}
     $$
     and otherwise $\mathbb{E}_p(X^c) = \infty$. In particular the expectation of $X$ is $b/(b-2)$ if $b \ge 3$ and $\infty$ if $b \le 2$. The variance of $X$ exists exactly when $b \ge 5$, and then
     $$
     \begin{aligned}
     &\operatorname{Var}_p(X) \\
     &\quad = \frac{2b^2(a+b-2)}{a(b-2)^2(b-4)}.
     \end{aligned}
     $$
   - (ii) Let $T$ follow $t_k$ and let $c$ be a positive real (we read $0^c = 0$). If $c < k$, then
     $$
     \begin{aligned}
     &\mathbb{E}_p(|T|^c) \\
     &\quad = k^{c/2}\,\frac{\operatorname{Beta}\bigl(\frac{1+c}{2}, \frac{k-c}{2}\bigr)}{\operatorname{Beta}\bigl(\frac{1}{2}, \frac{k}{2}\bigr)},
     \end{aligned}
     $$
     and if $c \ge k$ then $\mathbb{E}_p(|T|^c) = \infty$. Hence $T$ has no expectation if $k = 1$, and $\mathbb{E}_p(T) = 0$ if $k \ge 2$. $T$ has no variance if $k \le 2$, and $\operatorname{Var}_p(T) = k/(k-2)$ if $k \ge 3$.
6. (One and two degrees of freedom) For all real $x$,
   $$
   \begin{aligned}
   f_1(x) &= \frac{1}{\pi(1 + x^2)}, \\
   f_2(x) &= \frac{1}{(2 + x^2)^{3/2}}.
   \end{aligned}
   $$
   $f_1$ is called the **Cauchy density**. If $T$ follows $t_2$, then for all real $x$
   $$
   P_p(T \le x) = \frac{1}{2} + \frac{x}{2\sqrt{2 + x^2}}.
   $$

The pull-back condition in (2), (3), (4) holds automatically if $p$ is continuous with all values positive.
:::

## 직관

표준정규 통계량 $Z$를 상수로 나누면 다시 정규분포를 따릅니다. t분포는 상수 대신 $1$ 둘레에서 흔들리는 양 $\sqrt{V/k}$으로 나눈 것입니다. $V$의 평균이 $k$이므로 $V/k$의 평균은 $1$이지만, 이 값이 우연히 $0$에 가까우면 비가 아주 커집니다. 그래서 t분포의 밀도는 정규밀도처럼 $e^{-x^2/2}$의 빠르기로 줄지 않고 $|x|^{-(k+1)}$의 빠르기로만 줄어듭니다.

이 빠르기가 적률의 범위를 정합니다. $|x|^c$에 $|x|^{-(k+1)}$을 곱한 것의 적분이 유한하려면 $c - (k+1) < -1$, 곧 $c < k$여야 합니다. 자유도 $1$이면 평균조차 없고, 자유도 $2$이면 평균은 있지만 분산이 없습니다. 자유도가 커지면 $V/k$의 분산이 $2/k$로 작아지므로 꼬리가 두꺼운 정도도 줄어듭니다.

F분포는 두 "평균 제곱"의 비입니다. $V_1/a$와 $V_2/b$는 둘 다 평균이 $1$이므로 비는 대체로 $1$ 둘레에 있습니다. 비 $V_1/V_2$를 아는 것은 전체 $V_1 + V_2$에서 $V_1$이 차지하는 몫을 아는 것과 같고, 그 몫은 이미 베타밀도를 가진다는 것을 압니다. F분포의 계산은 모두 베타 함수로 돌아갑니다.

## 증명

:::idea
(2)는 $(Z, V)$를 $(Z/\sqrt{V/k}, V)$로 바꾸고 $V$를 적분해 없앤다. 남는 적분은 감마 적분이다. (3)은 $V_1/(V_1 + V_2)$가 베타밀도를 가진다는 것을 한 변수의 함수로 옮긴다. t분포의 적률은 $T^2$이 F분포를 따른다는 것으로, F분포의 적률은 베타밀도의 적률로 옮긴다.
:::

:::hint
$x \frown v$를 $x\sqrt{v/k} \frown v$로 보내는 사상의 야코비 행렬식은 얼마인가?
:::

:::hint
$B = V_1/(V_1 + V_2)$로 두면 $V_1/V_2$는 $B$의 어떤 함수인가?
:::

:::proof
[[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (n)을 "밀도 (n)", [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 (n)을 "기댓값 (n)", [[density-of-a-statistic|연속인 통계량의 밀도]]의 (n)을 "통계량 (n)", [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 (n)을 "독립 (n)", [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 (n)을 "감마 (n)", [[chi-squared-distribution|카이제곱분포]]의 (n)을 "카이제곱 (n)"이라 부른다. $\varphi$는 [[standard-normal-density|표준정규 밀도함수]]이다.

**(1)의 증명.** 두 함수가 연속이고 모든 값이 양수라는 것, $f_k$가 짝함수이고 $|x|$에 관해 순감소한다는 것은 식에서 나온다. 감마 (6)과 [[gamma-of-one-half|감마함수의 1/2 에서의 값]]의 (1)에 의해
$$
\operatorname{Beta}\Bigl(\frac{1}{2}, \frac{k}{2}\Bigr) = \frac{\sqrt{\pi}\,\Gamma(k/2)}{\Gamma((k+1)/2)}
$$
이므로 $f_k$의 둘째 식이 성립한다. $f_k$가 밀도라는 것은 (2)의 증명에서, $f_{a,b}$가 밀도라는 것은 (3)의 증명에서 함께 나온다.

**(2)의 증명.** $W = \mathbb{R} \frown (0, \infty)$ 위의 밀도 $q = \varphi \otimes \gamma_{k/2,1/2}$를 생각한다. 독립 (2)의 (i)에 의해 $q$는 $(Z, V)$의 밀도이므로, 감마 (2)에 의해 밀도 $q$에 관해 $z \frown v$를 $z/\sqrt{v/k}$로 보내는 통계량이 $f_k$를 밀도로 가진다는 것을 보이면 된다.

$G : W \to W$를 $G(x \frown v) = x\sqrt{v/k} \frown v$로 정하자. $G$는 $z \frown v$를 $z/\sqrt{v/k} \frown v$로 보내는 사상을 역사상으로 가지는 전단사이다. 두 사상의 성분은 연속인 편도함수를 가지므로 [[continuously-differentiable-map|연속미분가능]]하고, $G$의 야코비 행렬은 대각선 아래 성분이 $0$이고 대각선 성분이 $\sqrt{v/k}$, $1$이므로 [[determinant|행렬식]]이 $\sqrt{v/k} > 0$이다. 따라서 [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 첫머리에 의해 $H = G^{-1}$은 통계량 (4)의 가정을 만족하고, $q$에 관한 $H$의 밀도는
$$
\begin{aligned}
h(x \frown v) &= \varphi\bigl(x\sqrt{v/k}\bigr) \\
&\quad \cdot \gamma_{k/2,1/2}(v)\,\sqrt{v/k}
\end{aligned}
$$
이다.

$h$는 연속이고, [[standard-normal-density|표준정규 밀도함수]]의 (5)에 의해 모든 $x$와 $v$에서
$$
0 \le h(x \frown v) \le \frac{\varphi(0)}{\sqrt{k}}\,v^{1/2}\,\gamma_{k/2,1/2}(v)
$$
이다. 오른쪽을 $v$로 적분한 값은 감마 (4)를 지수 $1/2$로 쓰면 유한하다. 따라서 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (3)에 의해 $h$는 단면 조건을 만족하고, 통계량 (5)의 (i)에 의해 $x \frown v$를 $x$로 보내는 통계량은 $h$에 관해 $x$에서의 값이 $\int_{(0,\infty)} h(x \frown v)\,dv$인 함수를 밀도로 가진다. $q$는 연속이고 모든 값이 양수이므로 통계량 (6)의 (i)에 의해 이 함수는 $q$에 관한 $z/\sqrt{v/k}$의 밀도이다. $y = (1 + x^2/k)/2$로 두면 감마 (3)에 의해
$$
\begin{aligned}
&\int_{(0,\infty)} h(x \frown v)\,dv \\
&= \frac{1}{\sqrt{2\pi k}\;2^{k/2}\,\Gamma(k/2)} \\
&\quad \cdot \int_{(0,\infty)} v^{(k+1)/2-1}e^{-yv}\,dv \\
&= \frac{\Gamma((k+1)/2)}{\sqrt{2\pi k}\;2^{k/2}\,\Gamma(k/2)}\,y^{-(k+1)/2}
\end{aligned}
$$
이고, $y^{-(k+1)/2} = 2^{(k+1)/2}(1 + x^2/k)^{-(k+1)/2}$이므로 이것은 $f_k(x)$이다. 특히 $f_k$는 밀도이다.

**(3)의 증명.** 독립 (2)의 (i)과 감마 (2)에 의해, 표본공간이 $(0, \infty) \frown (0, \infty)$이고 밀도가 $q = \gamma_{a/2,1/2} \otimes \gamma_{b/2,1/2}$이며 $V_1$, $V_2$가 두 좌표인 경우에 보이면 된다. $q$는 연속이고 모든 값이 양수이다. 감마 (7)의 (i)에 의해 $B = V_1/(V_1 + V_2)$는 $\beta_{a/2,b/2}$를 밀도로 가진다. $w(u) = bu/(a(1-u))$로 정한 $w : (0, 1) \to (0, \infty)$는 전단사이고 역함수는 $w^{-1}(x) = ax/(b + ax)$이며, 두 함수는 연속미분가능하고
$$
(w^{-1})'(x) = \frac{ab}{(b + ax)^2} > 0
$$
이다. $1 - w^{-1}(x) = b/(b + ax)$이므로, 통계량 (4)에 의해 $\beta_{a/2,b/2}$에 관한 $w$의 밀도는
$$
\begin{aligned}
&\frac{1}{\operatorname{Beta}(a/2, b/2)}\,\frac{(ax)^{a/2-1}\,b^{b/2-1}}{(b+ax)^{(a+b)/2-2}} \\
&\quad \cdot \frac{ab}{(b+ax)^2} \\
&= \frac{a^{a/2}\,b^{b/2}}{\operatorname{Beta}(a/2, b/2)}\,\frac{x^{a/2-1}}{(b+ax)^{(a+b)/2}}
\end{aligned}
$$
이고, $(b + ax)^{(a+b)/2} = b^{(a+b)/2}(1 + ax/b)^{(a+b)/2}$이므로 이것은 $f_{a,b}(x)$이다. 특히 $f_{a,b}$는 밀도이다. $q$가 연속이고 양수이므로 통계량 (6)의 (i)에 의해 $w(B)$는 $f_{a,b}$를 밀도로 가지고, $w(B) = bV_1/(aV_2)$이다.

**(4)의 증명.** (i) 통계량 (6)의 (iii)에 의해 $-T$의 밀도로 $f_k(-x) = f_k(x)$를 잡을 수 있다. 따라서 $P_p(T > 0) = P_p(-T > 0) = P_p(T < 0)$이고, 통계량 (7)의 (i)에 의해 $P_p(T = 0) = 0$이므로 $P_p(T \le 0) = 1/2$이다. $T$가 되돌림 조건을 만족한다고 하자. 카이제곱 (2)에 의해, 밀도 $f_k|_{\mathbb{R}-\{0\}}$에 관해 $x$를 $x^2$으로 보내는 통계량의 밀도는
$$
\begin{aligned}
\frac{f_k(\sqrt{y})}{\sqrt{y}} &= \frac{1}{\sqrt{k}\,\operatorname{Beta}(1/2, k/2)}\,y^{-1/2} \\
&\quad \cdot \Bigl(1 + \frac{y}{k}\Bigr)^{-(k+1)/2}
\end{aligned}
$$
이고, 이것은 $f_{1,k}(y)$이다. 감마 (2)를 $M = \{0\}$으로 쓰면 결론이 성립한다.

(ii) (3)의 증명의 $w^{-1}$은 연속미분가능하고 도함수가 $0$이 아닌 전단사이다. $w$의 $\beta_{a/2,b/2}$에 관한 밀도가 $f_{a,b}$이므로 통계량 (6)의 (ii)를 $T = w$, $S = w^{-1}$로 쓰면($S \circ T$는 항등함수이고, $\{S \in R\}$은 닫힌구간이므로 사건이다) $\beta_{a/2,b/2}$는 $f_{a,b}$에 관한 $w^{-1}$의 밀도이다. 감마 (2)에 의해 $w^{-1}(X) = aX/(b + aX)$의 밀도는 $\beta_{a/2,b/2}$이다. 또 $(0, \infty)$에서 $x$를 $1/x$로 보내는 함수에 통계량 (4)를 쓰면 $f_{a,b}$에 관한 그 밀도는
$$
\begin{aligned}
&\frac{1}{t^2}\,f_{a,b}\Bigl(\frac{1}{t}\Bigr) \\
&= \frac{(a/b)^{a/2}}{\operatorname{Beta}(a/2, b/2)}\,t^{-a/2-1} \\
&\quad \cdot \Bigl(1 + \frac{a}{bt}\Bigr)^{-(a+b)/2}
\end{aligned}
$$
이다. $1 + a/(bt) = (a/(bt))(1 + bt/a)$이므로 이것은
$$
\begin{aligned}
&\frac{(a/b)^{-b/2}}{\operatorname{Beta}(a/2, b/2)}\,t^{b/2-1} \\
&\quad \cdot \Bigl(1 + \frac{bt}{a}\Bigr)^{-(a+b)/2}
\end{aligned}
$$
이고, 베타 함수의 대칭성에 의해 $f_{b,a}(t)$이다. 감마 (2)에 의해 $1/X$는 $F_{b,a}$를 따른다.

**(5)의 증명.** (i) 통계량 (2)의 (ii)에 의해 $\mathbb{E}_p(X^c)$은 $x^c$의 $f_{a,b}$에 관한 기댓값이고, $f_{a,b}$는 $\beta_{a/2,b/2}$에 관한 $w$의 밀도이므로 다시 같은 것에 의해 $w(u)^c = (b/a)^c\,u^c(1-u)^{-c}$의 $\beta_{a/2,b/2}$에 관한 기댓값이다. 감마 (6)에 의해 이것은 $a/2 + c > 0$이고 $b/2 - c > 0$이면 진술의 값이고 그렇지 않으면 $\infty$이다. $\alpha = a/2$, $\beta = b/2$로 쓰자. 감마 (6)과 $\Gamma(x+1) = x\Gamma(x)$에 의해 $\beta > 1$이면 $\operatorname{Beta}(\alpha+1, \beta-1)/\operatorname{Beta}(\alpha, \beta) = \alpha/(\beta-1)$이므로 $b \ge 3$에서
$$
\mathbb{E}_p(X) = \frac{b}{a} \cdot \frac{a/2}{b/2 - 1} = \frac{b}{b-2}
$$
이다. $X$의 분산이 있는 것은 정확히 $2 < b/2$, 곧 $b \ge 5$일 때이고, 그때
$$
\begin{aligned}
\mathbb{E}_p(X^2) &= \frac{b^2}{a^2} \cdot \frac{\alpha(\alpha+1)}{(\beta-1)(\beta-2)} \\
&= \frac{b^2(a+2)}{a(b-2)(b-4)}
\end{aligned}
$$
이므로 기댓값 (3)의 (i)에 의해
$$
\begin{aligned}
&\operatorname{Var}_p(X) \\
&= \frac{b^2}{a} \cdot \frac{(a+2)(b-2) - a(b-4)}{(b-2)^2(b-4)} \\
&= \frac{2b^2(a+b-2)}{a(b-2)^2(b-4)}
\end{aligned}
$$
이다.

(ii) $c > 0$이므로 $x$에서의 값이 $|x|^c$인 함수는 $\mathbb{R}$에서 연속이다. 통계량 (2)의 (ii)에 의해 $\mathbb{E}_p(|T|^c)$은 $|x|^c$의 $f_k$에 관한 기댓값이고, 기댓값 (2)의 (iii)에 의해 $0$을 빼고 계산해도 된다. (4)의 (i)의 증명에서 $\mathbb{R} - \{0\}$에서 $x^2$의 밀도는 $f_{1,k}$이므로 이 값은 $y^{c/2}$의 $f_{1,k}$에 관한 기댓값이고, (i)에 의해 진술의 식을 얻는다. $c/2 < k/2$가 아니면 $\infty$이다.

$c = 1$에서 $k = 1$이면 $T$의 기댓값이 없고 $k \ge 2$이면 있다. $k \ge 2$이면 $T$와 $-T$의 밀도가 같으므로 $\mathbb{E}_p(T) = \mathbb{E}_p(-T) = -\mathbb{E}_p(T)$이고, 값은 $0$이다. $c = 2$에서 $k \le 2$이면 $\mathbb{E}_p(T^2) = \infty$이므로 분산이 없고, $k \ge 3$이면 분산은
$$
\begin{aligned}
\mathbb{E}_p(T^2) &= k \cdot \frac{\operatorname{Beta}(3/2, k/2 - 1)}{\operatorname{Beta}(1/2, k/2)} \\
&= k \cdot \frac{1/2}{k/2 - 1} = \frac{k}{k-2}
\end{aligned}
$$
이다.

**(6)의 증명.** [[gamma-function|감마함수]]의 (4)와 [[gamma-of-one-half|감마함수의 1/2 에서의 값]]의 (1), (2)에 의해 $\Gamma(1) = 1$, $\Gamma(1/2) = \sqrt{\pi}$, $\Gamma(3/2) = \sqrt{\pi}/2$이다. 따라서 $f_1(x) = (1 + x^2)^{-1}/\pi$이고
$$
\begin{aligned}
f_2(x) &= \frac{\sqrt{\pi}/2}{\sqrt{2\pi}}\Bigl(\frac{2 + x^2}{2}\Bigr)^{-3/2} \\
&= \frac{1}{2\sqrt{2}} \cdot 2\sqrt{2}\,(2 + x^2)^{-3/2} \\
&= (2 + x^2)^{-3/2}
\end{aligned}
$$
이다. $K(x) = x/(2\sqrt{2 + x^2})$로 두면
$$
\begin{aligned}
K'(x) &= \frac{1}{2\sqrt{2 + x^2}} - \frac{x^2}{2(2 + x^2)^{3/2}} \\
&= \frac{1}{(2 + x^2)^{3/2}} = f_2(x)
\end{aligned}
$$
이다. $F(x) = P_p(T \le x)$라 하자. 통계량 (7)의 (i)과 밀도 (9)의 (iii)에 의해 $F' = f_2 = K'$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (2)에 의해 $F - K$는 상수함수이다. $K(0) = 0$이고 (4)의 (i)에 의해 $F(0) = 1/2$이므로 그 상수는 $1/2$이다.

마지막 문장은 감마 (1)의 (i)이다. (2), (3)에서는 독립이라는 가정에 의해 $(Z, V)$, $(V_1, V_2)$가 밀도를 가진다.
:::

## 예시와 반례

:::example[두 정규 통계량의 비]
$Z_1$, $Z_2$가 $\varphi$에서 뽑은 크기 $2$인 표본이라 합시다. $Z_2 = 0$인 점들을 빼면 $Z_1$과 $Z_2^2$은 독립이고 $Z_2^2$은 $\chi^2_1$을 따르므로, (2)에 의해 $Z_1/|Z_2|$는 $t_1$, 곧 코시밀도를 따릅니다. 정규분포를 따르는 두 통계량만으로 만든 양인데도 평균이 없습니다. 분모가 $0$에 가까울 확률이 작지 않기 때문입니다.
:::

:::example[자유도 2 에서 확률 구하기]
$T$가 $t_2$를 따르면 $x > 0$에서 $P(|T| \le x) = x/\sqrt{2 + x^2}$입니다. 이 값이 $1/2$인 $x$는 $4x^2 = 2 + x^2$에서 $x = \sqrt{2/3}$이고, $9/10$인 $x$는 $100x^2 = 81(2 + x^2)$에서 $x = \sqrt{162/19}$입니다. 뒤의 값은 약 $2.92$입니다. 표준정규분포에서 같은 물음의 답은 약 $1.64$이므로 꼬리가 훨씬 두껍습니다.
:::

:::counterexample[독립을 뺀 비]
$Z$가 $N(0, 1)$을 따르고 $V = Z^2$이라 합시다($Z \ne 0$인 곳에서). $Z$는 $N(0, 1)$을, $V$는 $\chi^2_1$을 따르지만 $Z/\sqrt{V/1} = Z/|Z|$의 값은 $1$과 $-1$뿐입니다. 한 점의 확률이 $1/2$이므로 이 비에는 밀도가 없고, $t_1$을 따르지 않습니다.
:::

:::counterexample[평균이 없는 분포의 표본평균]
$f_1$에서 뽑은 크기 $n$인 표본에서는 [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 (6)을 쓸 수 없습니다. 그 진술은 분산이 있다고 가정하는데 $t_1$에는 평균도 없습니다. $f_1$이 짝함수이므로 $0$이 평균일 것 같지만, $|x|f_1(x)$의 적분이 $\infty$이므로 기댓값을 정하지 않습니다.
:::

## 확인 질문

:::check[$X$가 $F_{a,b}$를 따를 때 기댓값 $b/(b-2)$이 1 보다 큰 까닭은 무엇인가요?]
$X = (V_1/a)/(V_2/b)$이고 $V_1$, $V_2$가 독립이면 기댓값은 $V_1/a$의 기댓값 $1$과 $b/V_2$의 기댓값의 곱입니다. $1/V_2$의 기댓값은 $1/(b-2)$이므로 둘째 인수는 $b/(b-2)$입니다. 평균이 $1$인 양의 역수의 평균은 $1$보다 클 수 있습니다.
:::

:::check[$t_k$의 밀도에서 $f_k(x)$에 $|x|^{k+1}$을 곱한 것은 x 가 커질 때 어떻게 되나요?]
양의 실수로 수렴합니다. $(1 + x^2/k)^{-(k+1)/2}\,|x|^{k+1} = (1/x^2 + 1/k)^{-(k+1)/2}$이고 이것은 $k^{(k+1)/2}$으로 갑니다. 어떤 $k$에서도 정규밀도보다 훨씬 천천히 줄어듭니다.
:::
