---
title: 선형가설의 F통계량
title_en: The F-Statistic for Linear Hypotheses
aliases: [선형가설, F통계량, 일원배치, 분산분석, 선형가설의 F검정, F-statistic, linear hypothesis, F-test for linear hypotheses, one-way analysis of variance, ANOVA]
kind: theorem
field: statistics
msc: ["62J10", "62F03"]
level: undergrad
summary: 평균벡터가 설계행렬의 열공간보다 작은 부분공간에 있다는 선형가설 아래에서, 작은 공간으로 맞출 때 잔차제곱합이 늘어나는 양과 원래의 잔차제곱합의 비가 F분포를 따름을 증명한다. 모수에 관한 연립일차방정식으로 적은 가설에서 그 비를 최소제곱추정량으로 쓰는 식을 얻고, 방정식이 하나이면 t분포를 따르는 비의 제곱임을 보인다. 여러 집단의 평균을 견주는 일원배치의 식을 얻는다.
requires: [statistical-test, linear-model-and-least-squares, normal-linear-model, integral-on-an-open-set, probability-density-on-an-open-set, density-of-a-statistic, independence-and-samples-with-densities, gamma-and-beta-densities, normal-distribution, chi-squared-distribution, student-t-and-f-distributions, linearity-of-expectation, expectation-with-respect-to-a-density, subspace, rank-nullity-theorem, rank-of-a-matrix, row-rank-equals-column-rank, kernel-of-transpose-product, standard-inner-product, orthogonal-vectors, orthonormal-list, orthonormal-basis, orthonormal-basis-exists, orthogonal-projection]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "17.3절, Theorem 17.16 과 그 증명 (p.142); 17.5절, Example 17.24 (p.144)"
    checked: original
    note: "Theorem 17.16 은 계수가 가득한 설계행렬에서 모수에 관한 연립일차방정식으로 적은 가설의 F통계량이 F분포를 따른다는 것과, 두 잔차제곱합의 차를 이차형식으로 쓰는 식을 적는다. (3)이 이것이다. 출처는 제약이 있는 최솟값을 라그랑주 승수로 구하고, 이 항목은 직교하는 두 벡터로 나누어 구한다. Example 17.24 가 일원배치이다. (5)가 이것이고, 예의 자료는 다른 수이다."
  - ref: ding-linear-model-and-extensions
    loc: "5.2절, Assumption 5.2 와 Theorem 5.4 (p.39), 그 증명 (p.40)"
    checked: original
    note: "Theorem 5.4 는 정규분포를 가정한 선형모형에서 여러 일차결합을 함께 다루는 F통계량이 F분포를 따른다는 것이다. (3)의 이차형식 꼴이다."
  - ref: guney-theory-of-statistics
    loc: "17.3절 Proposition 17.17 (p.142); 17.5절 Example 17.22 (p.144); 17.9절 Exercise 17.4 (p.148, 풀이 p.232)"
    checked: original
    note: "Example 17.22 는 단순회귀에서 기울기가 0 이라는 가설의 F통계량이 t통계량의 제곱이라고 적고, (4)와 예시 '기울기가 0 이라는 가설'이 이것이다. Exercise 17.4 는 이차항의 계수에서 같은 것을 확인하게 한다. Example 17.24 의 끝은 집단이 둘이면 F통계량이 합동 분산을 쓴 두 표본 t통계량의 제곱이라고 적고, 확인 질문 '두 집단의 평균을 견주면 F통계량은 t분포와 어떻게 이어지나요?'가 이와 같은 내용이다. Proposition 17.17 은 정규 선형모형의 F검정이 우도비 검정임을 보인다."
  - ref: ding-linear-model-and-extensions
    loc: "5.2절, Example 5.1, 5.2 (p.39); 5.5절, 연습문제 5.5, 5.6 (p.48)"
    checked: original
    note: "Example 5.1 과 5.2 는 절편을 뺀 모든 계수가 0 이라는 가설과 계수의 일부가 0 이라는 가설을 (3)의 방정식 꼴로 적는다. 연습문제 5.5 는 두 표본의 t통계량이 선형모형의 계수의 t통계량과 같음을, 연습문제 5.6 은 여러 집단의 평균이 같다는 가설을 다룬다. (5)와 확인 질문 '두 집단의 평균을 견주면 F통계량은 t분포와 어떻게 이어지나요?'가 같은 상황이다."
  - ref: statproofbook
    loc: "P/anova1-f (F-test for main effect in one-way analysis of variance); P/mlr-f (F-test for multiple linear regression using contrast-based inference)"
    checked: original
    note: "P/anova1-f 가 일원배치의 F통계량과 그 분포로 (5)이고, P/mlr-f 가 여러 일차결합을 함께 다루는 F통계량으로 (3)의 이차형식 꼴이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
선형모형 $(Y, A, \beta, \sigma)$, 잔차제곱합 $\mathrm{RSS}$, 최소제곱추정량 $\hat{\beta}$, $s^2$, $w_c$는 [[linear-model-and-least-squares|선형모형과 최소제곱추정량]]의 것이고, 정규 선형모형과 $T_{c,\theta}$는 [[normal-linear-model|정규 선형모형]]의 것이다. $\chi^2_k$를 따른다는 것은 [[chi-squared-distribution|카이제곱분포]]의 것이고 $F_{a,b}$와 그 밀도 $f_{a,b}$는 [[student-t-and-f-distributions|t분포와 F분포]]의 것이다. 뺄 수 있는 집합은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이고, 밀도의 뜻으로 독립은 [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 것이다. 직교사영 $\operatorname{proj}_E$는 [[orthogonal-projection|직교사영]]의 것이다. $n$, $d$는 자연수이고, $(Y, A, \beta, \sigma)$는 $n \times d$ 설계행렬 $A$를 가진 선형모형이며, $E = \operatorname{Col} A$, $r = \operatorname{rank} A$이다.

**선형가설.** $E_0$이 $E$에 포함되는 $\mathbb{R}^n$의 [[subspace|부분공간]]이고 $r_0 = \dim E_0 < r$라 하자. $r_0 = 0$이어도 된다. $A\beta(\theta) \in E_0$이라는 조건을 $E_0$이 정하는 **선형가설**(linear hypothesis)이라 하고, 이 조건을 만족하는 $\theta$ 전체의 집합을 $\Theta_0$으로 쓴다. 가설을 받아들이고 다시 맞춘 잔차제곱합을
$$
\mathrm{RSS}_0 = \lVert Y - \operatorname{proj}_{E_0} Y \rVert^2
$$
으로 둔다. $r < n$일 때 $\mathrm{RSS} \ne 0$인 점에서
$$
F = \frac{(\mathrm{RSS}_0 - \mathrm{RSS})/(r - r_0)}{\mathrm{RSS}/(n - r)}
$$
를 이 가설의 **F통계량**(F-statistic)이라 한다. $\theta$를 쓰지 않고 정한 함수이다.

다음이 성립한다.

1. (잔차제곱합의 분해) $\mathcal{X}$의 모든 점에서 $\mathrm{RSS}_0 = \min_{v \in E_0} \lVert Y - v \rVert^2$이고
   $$
   \begin{aligned}
   &\mathrm{RSS}_0 - \mathrm{RSS} \\
   &\quad = \lVert \operatorname{proj}_E Y - \operatorname{proj}_{E_0} Y \rVert^2 \ge 0
   \end{aligned}
   $$
   이다. 모든 $\theta \in \Theta$에서 $\mu = A\beta(\theta)$로 두면
   $$
   \begin{aligned}
   &\mathbb{E}_\theta(\mathrm{RSS}_0 - \mathrm{RSS}) \\
   &\quad = (r - r_0)\,\sigma(\theta)^2 \\
   &\qquad + \lVert \mu - \operatorname{proj}_{E_0} \mu \rVert^2
   \end{aligned}
   $$
   이다. 여기까지는 선형모형이면 되고 정규분포를 가정하지 않는다.
2. (F분포) $(Y, A, \beta, \sigma)$가 정규 선형모형이고 $r < n$이라 하자. $\mathrm{RSS} = 0$이거나 $\mathrm{RSS}_0 = \mathrm{RSS}$인 점 전체의 집합 $N_0$은 $\mathcal{X}$에서 뺄 수 있는 집합이다. 모든 $\theta \in \Theta_0$에서, $p_\theta$에 관해 $\mathcal{X} - N_0$ 위에서 다음이 성립한다.
   - (i) $(\mathrm{RSS}_0 - \mathrm{RSS})/\sigma(\theta)^2$은 $\chi^2_{r-r_0}$을, $\mathrm{RSS}/\sigma(\theta)^2$은 $\chi^2_{n-r}$를 따르고, 둘은 밀도의 뜻으로 독립이다.
   - (ii) $F$는 $F_{r-r_0,\,n-r}$를 따른다. 따라서 $a = r - r_0$, $b = n - r$로 두면, 모든 $f > 0$에서 $\{F \ge f\}$는 사건이고, $\theta \in \Theta_0$이 무엇이든
     $$
     P_\theta(F \ge f) = \int_{(f,\infty)} f_{a,b}
     $$
     이다.
3. (방정식으로 적은 가설) $(Y, A, \beta, \sigma)$가 정규 선형모형이고 $r = d < n$이라 하자. $q$는 자연수이고, $C$는 계수가 $q$인 $q \times d$ 행렬이며, $h \in \mathbb{R}^q$이다. $K = C(A^TA)^{-1}C^T$로 두면 $K$는 가역이고, $\delta = C\hat{\beta} - h$로 두면 $\mathcal{X}$의 모든 점에서
   $$
   \begin{aligned}
   &\min\{\lVert Y - Ab \rVert^2 : Cb = h\} \\
   &\quad = \mathrm{RSS} + \langle K^{-1}\delta, \delta \rangle
   \end{aligned}
   $$
   이다. $\mathrm{RSS} = 0$이거나 $C\hat{\beta} = h$인 점 전체의 집합은 $\mathcal{X}$에서 뺄 수 있는 집합이고, $C\beta(\theta) = h$인 모든 $\theta$에서
   $$
   F_{C,h} = \frac{\langle K^{-1}\delta, \delta \rangle}{q\,s^2}
   $$
   는 그 밖에서 $F_{q,\,n-d}$를 따른다. $h = 0$이면 $F_{C,h}$는 $E_0 = \{Ab : Cb = 0\}$의 F통계량이다.
4. (방정식이 하나일 때) (3)에서 $q = 1$이고 $C$의 하나뿐인 행이 $c \in \mathbb{R}^d$이며 $h$를 실수로 보면, $\mathrm{RSS} \ne 0$인 모든 점에서
   $$
   F_{C,h} = \biggl(\frac{\langle c, \hat{\beta} \rangle - h}{s\,\lVert w_c \rVert}\biggr)^2
   $$
   이다. $\langle c, \beta(\theta) \rangle = h$인 $\theta$에서는 오른쪽이 $T_{c,\theta}^2$이다.
5. (일원배치) $k \ge 2$이고 $g : \{1, \dots, n\} \to \{1, \dots, k\}$가 전사라 하자. $n_j$는 $g(i) = j$인 $i$의 개수이다. $A$가 $(i, j)$ 성분이 $g(i) = j$일 때 $1$이고 그 밖에서 $0$인 $n \times k$ 행렬이면 $\mathbb{E}_\theta(Y_i) = \beta_{g(i)}(\theta)$이고 $r = k$이다. $\overline{Y}_j$를 $g(i) = j$인 $Y_i$들의 평균, $\overline{Y}$를 모든 $Y_i$의 평균이라 하면, $E_0 = \operatorname{span}((1, \dots, 1))$에서
   $$
   \begin{aligned}
   \mathrm{RSS} &= \sum_{i=1}^{n} \bigl(Y_i - \overline{Y}_{g(i)}\bigr)^2, \\
   \mathrm{RSS}_0 &= \sum_{i=1}^{n} \bigl(Y_i - \overline{Y}\bigr)^2, \\
   \mathrm{RSS}_0 - \mathrm{RSS} &= \sum_{j=1}^{k} n_j\bigl(\overline{Y}_j - \overline{Y}\bigr)^2
   \end{aligned}
   $$
   이고, 선형가설은 $\beta_1(\theta) = \cdots = \beta_k(\theta)$이다. 정규 선형모형이고 $k < n$이면 이 조건을 만족하는 모든 $\theta$에서 $F$는 $F_{k-1,\,n-k}$를 따른다. $k = n$이면 $\mathrm{RSS} = 0$이고 $F$를 정하지 않는다.
:::

:::english
Linear models $(Y, A, \beta, \sigma)$, the residual sum of squares $\mathrm{RSS}$, the least squares estimator $\hat{\beta}$, $s^2$ and $w_c$ are those of the entry on linear models and the least squares estimator, and normal linear models and $T_{c,\theta}$ are those of the entry on normal linear models. Following $\chi^2_k$ is that of the entry on the chi-squared distribution, and $F_{a,b}$ and its density $f_{a,b}$ are those of the entry on the t- and F-distributions. Negligible relatively closed subsets are those of the entry on the integral on an open set, and independence with densities is that of the entry on independent statistics and samples with densities. The orthogonal projection $\operatorname{proj}_E$ is that of the entry on orthogonal projection. Here $n$, $d$ are natural numbers, $(Y, A, \beta, \sigma)$ is a linear model with an $n \times d$ design matrix $A$, $E = \operatorname{Col} A$ and $r = \operatorname{rank} A$.

**Linear hypotheses.** Let $E_0$ be a subspace of $\mathbb{R}^n$ contained in $E$ with $r_0 = \dim E_0 < r$. We allow $r_0 = 0$. The condition $A\beta(\theta) \in E_0$ is called the **linear hypothesis** given by $E_0$, and we write $\Theta_0$ for the set of all $\theta$ satisfying it. The residual sum of squares of the fit that accepts the hypothesis is
$$
\mathrm{RSS}_0 = \lVert Y - \operatorname{proj}_{E_0} Y \rVert^2.
$$
When $r < n$, at the points where $\mathrm{RSS} \ne 0$,
$$
F = \frac{(\mathrm{RSS}_0 - \mathrm{RSS})/(r - r_0)}{\mathrm{RSS}/(n - r)}
$$
is called the **F-statistic** of this hypothesis. It is a function defined without using $\theta$.

The following hold.

1. (Decomposition of the residual sum of squares) At every point of $\mathcal{X}$ we have $\mathrm{RSS}_0 = \min_{v \in E_0} \lVert Y - v \rVert^2$ and
   $$
   \begin{aligned}
   &\mathrm{RSS}_0 - \mathrm{RSS} \\
   &\quad = \lVert \operatorname{proj}_E Y - \operatorname{proj}_{E_0} Y \rVert^2 \ge 0.
   \end{aligned}
   $$
   For every $\theta \in \Theta$, with $\mu = A\beta(\theta)$,
   $$
   \begin{aligned}
   &\mathbb{E}_\theta(\mathrm{RSS}_0 - \mathrm{RSS}) \\
   &\quad = (r - r_0)\,\sigma(\theta)^2 \\
   &\qquad + \lVert \mu - \operatorname{proj}_{E_0} \mu \rVert^2.
   \end{aligned}
   $$
   Up to here a linear model suffices and no normal distribution is assumed.
2. (F-distribution) Let $(Y, A, \beta, \sigma)$ be a normal linear model and $r < n$. The set $N_0$ of all points where $\mathrm{RSS} = 0$ or $\mathrm{RSS}_0 = \mathrm{RSS}$ is a negligible relatively closed subset of $\mathcal{X}$. For every $\theta \in \Theta_0$, the following hold on $\mathcal{X} - N_0$ with respect to $p_\theta$.
   - (i) $(\mathrm{RSS}_0 - \mathrm{RSS})/\sigma(\theta)^2$ follows $\chi^2_{r-r_0}$, $\mathrm{RSS}/\sigma(\theta)^2$ follows $\chi^2_{n-r}$, and the two are independent with densities.
   - (ii) $F$ follows $F_{r-r_0,\,n-r}$. Hence, with $a = r - r_0$ and $b = n - r$, for every $f > 0$ the set $\{F \ge f\}$ is an event, and whatever $\theta \in \Theta_0$ is,
     $$
     P_\theta(F \ge f) = \int_{(f,\infty)} f_{a,b}.
     $$
3. (Hypotheses given by equations) Let $(Y, A, \beta, \sigma)$ be a normal linear model with $r = d < n$. Let $q$ be a natural number, $C$ a $q \times d$ matrix of rank $q$, and $h \in \mathbb{R}^q$. With $K = C(A^TA)^{-1}C^T$, the matrix $K$ is invertible, and with $\delta = C\hat{\beta} - h$, at every point of $\mathcal{X}$
   $$
   \begin{aligned}
   &\min\{\lVert Y - Ab \rVert^2 : Cb = h\} \\
   &\quad = \mathrm{RSS} + \langle K^{-1}\delta, \delta \rangle.
   \end{aligned}
   $$
   The set of all points where $\mathrm{RSS} = 0$ or $C\hat{\beta} = h$ is a negligible relatively closed subset of $\mathcal{X}$, and for every $\theta$ with $C\beta(\theta) = h$,
   $$
   F_{C,h} = \frac{\langle K^{-1}\delta, \delta \rangle}{q\,s^2}
   $$
   follows $F_{q,\,n-d}$ outside it. If $h = 0$, then $F_{C,h}$ is the F-statistic of $E_0 = \{Ab : Cb = 0\}$.
4. (A single equation) In (3), let $q = 1$, let $c \in \mathbb{R}^d$ be the only row of $C$, and regard $h$ as a real number. Then at every point where $\mathrm{RSS} \ne 0$,
   $$
   F_{C,h} = \biggl(\frac{\langle c, \hat{\beta} \rangle - h}{s\,\lVert w_c \rVert}\biggr)^2.
   $$
   For $\theta$ with $\langle c, \beta(\theta) \rangle = h$ the right-hand side is $T_{c,\theta}^2$.
5. (One-way layout) Let $k \ge 2$ and let $g : \{1, \dots, n\} \to \{1, \dots, k\}$ be surjective. Let $n_j$ be the number of $i$ with $g(i) = j$. If $A$ is the $n \times k$ matrix whose $(i, j)$ entry is $1$ when $g(i) = j$ and $0$ otherwise, then $\mathbb{E}_\theta(Y_i) = \beta_{g(i)}(\theta)$ and $r = k$. Let $\overline{Y}_j$ be the mean of the $Y_i$ with $g(i) = j$ and $\overline{Y}$ the mean of all $Y_i$. For $E_0 = \operatorname{span}((1, \dots, 1))$,
   $$
   \begin{aligned}
   \mathrm{RSS} &= \sum_{i=1}^{n} \bigl(Y_i - \overline{Y}_{g(i)}\bigr)^2, \\
   \mathrm{RSS}_0 &= \sum_{i=1}^{n} \bigl(Y_i - \overline{Y}\bigr)^2, \\
   \mathrm{RSS}_0 - \mathrm{RSS} &= \sum_{j=1}^{k} n_j\bigl(\overline{Y}_j - \overline{Y}\bigr)^2,
   \end{aligned}
   $$
   and the linear hypothesis is $\beta_1(\theta) = \cdots = \beta_k(\theta)$. If the model is a normal linear model and $k < n$, then $F$ follows $F_{k-1,\,n-k}$ for every $\theta$ satisfying this condition. If $k = n$, then $\mathrm{RSS} = 0$ and $F$ is not defined.
:::

## 직관

같은 사건을 두 사람이 설명한다고 합시다. 한 사람은 짧게, 다른 사람은 짧은 설명에 사정을 몇 가지 덧붙여 말합니다. 덧붙인 사정이 많을수록 앞뒤가 더 잘 맞는 것은 당연하므로, 더 잘 맞는다는 것만으로 긴 설명을 고를 수는 없습니다. 덧붙인 사정 하나마다 줄어든 어긋남이, 아무 뜻 없는 사정 하나가 줄여 줄 만한 양보다 훨씬 큰지를 보아야 합니다.

짧은 설명이 $E_0$으로 맞추는 것이고 긴 설명이 $E$로 맞추는 것입니다. $\mathrm{RSS}_0 - \mathrm{RSS}$가 줄어든 어긋남이고, 덧붙인 방향의 수 $r - r_0$으로 나누면 방향 하나마다의 몫입니다. 아무 뜻 없는 방향 하나의 몫은 평균해서 $\sigma(\theta)^2$이고, 이것을 $\mathrm{RSS}/(n - r)$로 어림합니다. $F$는 그 둘의 비입니다.

짧은 설명이 맞으면 $F$의 위아래는 모두 $\sigma(\theta)^2$ 둘레에서 흔들립니다. 맞지 않으면 (1)의 마지막 항만큼 위쪽이 커집니다. $F$가 크면 짧은 설명을 의심하게 되고, 얼마나 크면 의심할 만한지는 (2)의 F분포가 알려 줍니다.

## 증명

:::idea
$E_0$, $E$, $\mathbb{R}^n$에 차례로 맞춘 정규직교 기저를 잡습니다. $\mathrm{RSS}_0 - \mathrm{RSS}$는 가운데 묶음의 좌표의 제곱합이고 $\mathrm{RSS}$는 마지막 묶음의 좌표의 제곱합입니다. 가설 아래에서는 두 묶음의 평균이 모두 $0$이므로 카이제곱분포의 직교하는 묶음에 관한 정리를 그대로 쓸 수 있습니다. (3)은 원점을 $Cb = h$인 점으로 옮겨 (2)로 돌아갑니다.
:::

:::hint[힌트 1]
$\operatorname{proj}_E Y - \operatorname{proj}_{E_0} Y$는 어느 공간에 있나요? $Y - \operatorname{proj}_E Y$와 직교하나요?
:::

:::hint[힌트 2]
(3)에서 $W = A(A^TA)^{-1}C^T$, $v = A(\hat{\beta} - b)$로 두면 $Cb = h$라는 조건은 $W^Tv = C\hat{\beta} - h$가 됩니다. 이 조건을 지키는 $v$ 가운데 가장 짧은 것은 무엇인가요?
:::

:::hint[힌트 3]
$Cb_* = h$인 $b_*$를 하나 잡고 $Y$ 대신 $Y - Ab_*$를 보세요. $Z_\theta$는 어떻게 바뀌나요?
:::

:::proof
**1의 증명.** 첫 등식은 [[orthogonal-projection|직교사영]]의 (2)이다. $D = \operatorname{proj}_E Y - \operatorname{proj}_{E_0} Y$는 $E_0 \subseteq E$이므로 $E$에 속하고, $Y - \operatorname{proj}_E Y$는 $E$와 직교한다. $Y - \operatorname{proj}_{E_0} Y$는 이 둘의 합이므로 [[orthogonal-vectors|직교]]의 (5)에 의해 $\mathrm{RSS}_0 = \mathrm{RSS} + \lVert D \rVert^2$이다.

$P_0 = [\operatorname{proj}_{E_0}]$으로 쓰면 $Y - \operatorname{proj}_{E_0} Y = (I_n - P_0)Y$이다. $P_0$은 대칭이고 $P_0P_0 = P_0$이므로 [[linear-model-and-least-squares|선형모형과 최소제곱추정량]]의 (1)에 의해 이 통계량의 공분산행렬은 $\sigma(\theta)^2(I_n - P_0)$이고 평균벡터는 $\mu - P_0\mu$이다. 같은 (1)의 마지막 식과 같은 항목의 (5)에 의해
$$
\begin{aligned}
\mathbb{E}_\theta(\mathrm{RSS}_0) &= (n - r_0)\,\sigma(\theta)^2 \\
&\quad + \lVert \mu - P_0\mu \rVert^2
\end{aligned}
$$
이다. 같은 (5)에 의해 $\mathbb{E}_\theta(\mathrm{RSS}) = (n - r)\,\sigma(\theta)^2$이고, 기댓값의 선형성(이산형에서 [[linearity-of-expectation|기댓값의 선형성]]의 (2), 연속형에서 [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 (1)의 (iii))으로 빼면 된다.

**2의 증명.** [[orthonormal-basis-exists|정규직교 기저의 존재와 확장]]의 (3)과 (2)에 의해 $E_0$의 정규직교 기저 $u_1, \dots, u_{r_0}$을 잡고, $E$의 정규직교 기저 $u_1, \dots, u_r$로, 다시 $\mathbb{R}^n$의 정규직교 기저 $u_1, \dots, u_n$으로 늘린다($r_0 = 0$이면 빈 열에서 시작한다). $z \in \mathbb{R}^n$에 대하여
$$
\begin{aligned}
V_1(z) &= \sum_{j=r_0+1}^{r} \langle z, u_j \rangle^2, \\
V_2(z) &= \sum_{j=r+1}^{n} \langle z, u_j \rangle^2
\end{aligned}
$$
으로 두자. $\operatorname{proj}_{E_0} Y$, $\operatorname{proj}_E Y$, $Y$를 이 기저로 펼치면(같은 항목의 (4)와 [[orthonormal-basis|정규직교 기저]]의 (2), (3)) (1)에 의해
$$
\begin{aligned}
\mathrm{RSS}_0 - \mathrm{RSS} &= V_1(Y), \\
\mathrm{RSS} &= V_2(Y)
\end{aligned}
$$
이다. $M_0 = \{z \in \mathbb{R}^n : V_1(z) = 0 \text{ 또는 } V_2(z) = 0\}$으로 두면 $N_0 = \{Y \in M_0\}$이다.

$\mathbb{R}^n$ 위의 밀도 $\varphi^{(n)}$에 관해 항등사상은 $\varphi^{(n)}$을 밀도로 가지고 되돌림 조건을 만족한다([[normal-distribution|정규분포]]의 마지막 문장). [[chi-squared-distribution|카이제곱분포]]의 (5)를 항등사상과 $j_0 = r_0$, $j_1 = r$, $j_2 = n$에 쓰면, $M_0$은 $\mathbb{R}^n$에서 뺄 수 있는 집합이고 $\mathbb{R}^n - M_0$에서 $V_1$은 $\chi^2_{r-r_0}$을, $V_2$는 $\chi^2_{n-r}$를 따르며 둘은 밀도의 뜻으로 독립이다($r_0 \ge 1$이면 세 개의 독립에서 첫째를 뺀 것이고, [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 (2)의 (iii)이다). $Y$가 되돌림 조건을 만족하므로 $N_0$은 $\mathcal{X}$에서 뺄 수 있는 집합이다. 이 말에는 $\theta$가 쓰이지 않았다.

$\theta \in \Theta_0$을 잡고 $\mu = A\beta(\theta)$, $\sigma = \sigma(\theta)$, $Z = \sigma^{-1}(Y - \mu)$로 쓴다. $\mu \in E_0$이므로 $j > r_0$이면 $\langle \mu, u_j \rangle = 0$이고 $\langle Y, u_j \rangle = \sigma\langle Z, u_j \rangle$이다. 따라서 $V_1(Y) = \sigma^2V_1(Z)$, $V_2(Y) = \sigma^2V_2(Z)$이고 $N_0 = \{Z \in M_0\}$이다. [[normal-linear-model|정규 선형모형]]의 (1)에 의해 $Z$는 $\varphi^{(n)}$을 밀도로 가지고 되돌림 조건을 만족하므로, 카이제곱분포의 (5)를 $Z$에 쓰면 (i)이다.

(ii): $\varphi^{(n)}$은 연속이고 양수이므로 $\mathbb{R}^n - M_0$에서 [[student-t-and-f-distributions|t분포와 F분포]]의 (3)을 쓸 수 있고, $z$에서의 값이
$$
G(z) = \frac{V_1(z)/(r - r_0)}{V_2(z)/(n - r)}
$$
인 연속함수 $G : \mathbb{R}^n - M_0 \to (0, \infty)$는 $F_{r-r_0,\,n-r}$를 따른다. $\mathcal{X} - N_0$에서 $\sigma^2$이 약분되어 $F = G \circ Z$이다. [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 (2)를 $T = Z$, $M = M_0$, $S = G$에 쓰면 $F$는 $\mathcal{X} - N_0$에서 $F_{r-r_0,\,n-r}$를 따른다. [[density-of-a-statistic|연속인 통계량의 밀도]]의 (7)의 (i)에 의해 $\{F < f\}$는 사건이고 $P_\theta(F = f) = 0$이며, $P_\theta(F \le f)$는 $f$ 이하인 양수 전체의 $f_{r-r_0,\,n-r}$에 관한 확률이다. 여사건의 확률이 (ii)의 적분이고, 거기에 $\theta$는 나타나지 않는다. $N_0$의 확률은 $0$이므로 $\mathcal{X} - N_0$에서 말하든 $\mathrm{RSS} \ne 0$인 점 전체에서 말하든 확률은 같다([[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (8)의 (i)).

**3의 증명.** $\Gamma = (A^TA)^{-1}$, $W = A\Gamma C^T$로 두자. $\Gamma$는 대칭이므로 $W^TW = C\Gamma A^TA\Gamma C^T = K$이다. $z \in \mathbb{R}^q$이고 $Wz = 0$이면 $0 = A^TWz = C^Tz$이다. [[row-rank-equals-column-rank|행 계수와 열 계수]]의 (2)에 의해 $\operatorname{rank} C^T = q$이므로 [[rank-of-a-matrix|행렬의 계수]]의 (2)에 의해 $z = 0$이다. 따라서 $\operatorname{rank} W = q$이고, [[kernel-of-transpose-product|AᵀA 의 핵과 가역성]]의 (4)에 의해 $K = W^TW$는 가역이다.

$\mathcal{X}$의 점을 하나 잡는다. $Cb = h$인 $b$에 대하여 $v = A(\hat{\beta} - b)$로 두면 $Y - Ab = (Y - A\hat{\beta}) + v$이고 $Y - A\hat{\beta}$는 $E$와 직교하므로
$$
\lVert Y - Ab \rVert^2 = \mathrm{RSS} + \lVert v \rVert^2
$$
이다. 또 $W^Tv = C\Gamma A^TA(\hat{\beta} - b) = C\hat{\beta} - Cb = \delta$이다. $v_0 = WK^{-1}\delta$로 두면 $W^Tv_0 = KK^{-1}\delta = \delta$이므로 $W^T(v - v_0) = 0$이고, [[standard-inner-product|ℝⁿ 의 표준내적]]의 (4)에 의해
$$
\begin{aligned}
&\langle v - v_0, v_0 \rangle \\
&\quad = \langle W^T(v - v_0), K^{-1}\delta \rangle = 0
\end{aligned}
$$
이다. 따라서 $\lVert v \rVert^2 = \lVert v_0 \rVert^2 + \lVert v - v_0 \rVert^2 \ge \lVert v_0 \rVert^2$이다. $b = \hat{\beta} - \Gamma C^TK^{-1}\delta$이면 $Cb = C\hat{\beta} - KK^{-1}\delta = h$이고 $v = v_0$이므로 이 하한에 이른다. 끝으로
$$
\begin{aligned}
\lVert v_0 \rVert^2 &= \langle WK^{-1}\delta, v_0 \rangle \\
&= \langle K^{-1}\delta, W^Tv_0 \rangle \\
&= \langle K^{-1}\delta, \delta \rangle
\end{aligned}
$$
이다. 이것이 최솟값의 식이다. 이 값이 $0$이면 $v_0 = 0$이고 $\delta = W^Tv_0 = 0$이다.

이제 분포를 본다. $b_* = \Gamma C^TK^{-1}h$로 두면 $Cb_* = h$이다. $Y' = Y - Ab_*$, $\beta' = \beta - b_*$로 두면 $Y'$은 연속이고 모든 $\theta$에서
$$
\begin{aligned}
&\sigma(\theta)^{-1}\bigl(Y' - A\beta'(\theta)\bigr) \\
&\quad = \sigma(\theta)^{-1}\bigl(Y - A\beta(\theta)\bigr)
\end{aligned}
$$
이다. 정규 선형모형의 (1)에 의해 $(Y', A, \beta', \sigma)$도 정규 선형모형이다. $E_0 = \{Ab : Cb = 0\}$은 $E$에 포함되는 부분공간이다. [[rank-nullity-theorem|차원 정리]]에 의해 $\{b : Cb = 0\}$의 차원은 $d - q$이고 $b$를 $Ab$로 보내는 사상은 단사이므로 $r_0 = d - q < d$이다. $Ab_* \in E$이므로 $Y'$의 잔차는 $Y$의 잔차와 같고 두 잔차제곱합은 같다. $\{b_* + b : Cb = 0\} = \{b : Cb = h\}$이므로 (1)에 의해
$$
\begin{aligned}
\mathrm{RSS}'_0 &= \min\{\lVert Y' - Ab \rVert^2 : Cb = 0\} \\
&= \min\{\lVert Y - Ab \rVert^2 : Cb = h\}
\end{aligned}
$$
이다. 여기서 $\mathrm{RSS}'_0$은 $Y'$과 $E_0$에 대한 것이다. 앞의 식에 의해 $Y'$과 $E_0$의 F통계량은 $F_{C,h}$이고, (2)의 $N_0$은 $\mathrm{RSS} = 0$이거나 $\delta = 0$인 점 전체의 집합이다. $A\beta'(\theta) \in E_0$인 것은 $A$를 곱하는 사상이 단사이므로 정확히 $C\beta'(\theta) = 0$, 곧 $C\beta(\theta) = h$일 때이다. (2)의 (ii)가 결론이다. $h = 0$이면 $b_* = 0$이고 $Y' = Y$이다.

**4의 증명.** $c \ne 0$이다. $C$의 계수가 $1$이기 때문이다. $C^T$의 하나뿐인 열이 $c$이므로 $K$의 하나뿐인 성분은 $\langle \Gamma c, c \rangle$이고, 선형모형과 최소제곱추정량의 (6)에 의해 이것은 $\lVert w_c \rVert^2$이다. $C\hat{\beta}$의 하나뿐인 성분은 $\langle c, \hat{\beta} \rangle$이다. (3)의 식에 넣는다. 마지막 말은 정규 선형모형의 (4)의 $T_{c,\theta}$의 식이다.

**5의 증명.** $A$의 $j$번째 열을 $\mathbf{a}_j$라 하자. $g$가 전사이므로 $\mathbf{a}_j \ne 0$이고, $j \ne l$이면 $\langle \mathbf{a}_j, \mathbf{a}_l \rangle = 0$이며 $\lVert \mathbf{a}_j \rVert^2 = n_j$이다. 따라서 직교사영의 (3)에 의해
$$
\begin{aligned}
\operatorname{proj}_E Y &= \sum_{j=1}^{k} \frac{\langle Y, \mathbf{a}_j \rangle}{n_j}\,\mathbf{a}_j \\
&= \sum_{j=1}^{k} \overline{Y}_j\,\mathbf{a}_j
\end{aligned}
$$
이고, 그 $i$번째 성분은 $\overline{Y}_{g(i)}$이다. 영벡터가 아닌 직교하는 열은 일차독립이므로([[orthonormal-list|직교하는 열과 정규직교 열]]의 (2)) $r = k$이다. $(1, \dots, 1) = \mathbf{a}_1 + \cdots + \mathbf{a}_k$이므로 $E_0 \subseteq E$이고 $r_0 = 1 < k$이며, $\operatorname{proj}_{E_0} Y$의 모든 성분은 $\overline{Y}$이다. 앞의 두 식은 정의이고, 셋째 식은 (1)에 의해 $\sum_{i=1}^{n}(\overline{Y}_{g(i)} - \overline{Y})^2$이며 $g(i) = j$인 $n_j$개의 항을 묶은 것이다. $A\beta(\theta) \in E_0$인 것은 $\beta_{g(i)}(\theta)$가 모든 $i$에서 같을 때이고, $g$가 전사이므로 $\beta_1(\theta) = \cdots = \beta_k(\theta)$일 때이다. 분포는 (2)이다. $k = n$이면 $r = n$이므로 선형모형과 최소제곱추정량의 (5)에 의해 $\mathrm{RSS} = 0$이다.
:::

## 예시와 반례

:::example[세 집단의 평균 견주기]
세 집단에서 $(1, 3)$, $(4, 6)$, $(5, 7, 9)$를 얻었다고 합시다. $n = 7$, $k = 3$이고 집단의 평균은 $2$, $5$, $7$, 전체의 평균은 $35/7 = 5$입니다.
$$
\begin{aligned}
&\mathrm{RSS} = 2 + 2 + 8 = 12, \\
&\mathrm{RSS}_0 - \mathrm{RSS} \\
&\quad = 2 \cdot 9 + 2 \cdot 0 + 3 \cdot 4 = 30
\end{aligned}
$$
이고, 전체의 평균에서 잰 제곱합은 $16 + 4 + 1 + 1 + 0 + 4 + 16 = 42$로 둘의 합과 같습니다. $F = (30/2)/(12/4) = 5$입니다.

정규 선형모형이고 세 평균이 같으면 $F$는 $F_{2,4}$를 따릅니다. [[student-t-and-f-distributions|t분포와 F분포]]의 식에서 $f_{2,4}(x) = (1 + x/2)^{-3}$이고, $-(1 + x/2)^{-2}$이 그 원시함수이므로 $P_\theta(F \ge 5) = (1 + 5/2)^{-2} = 4/49$입니다. 세 평균이 같을 때 이만큼 크거나 더 큰 값이 나올 확률은 약 $0.08$입니다.
:::

:::example[F검정]
(2)는 [[statistical-test|가설과 검정]]의 말로 검정 하나를 줍니다. 정규 선형모형에서 $r < n$이고 $\Theta_0 \ne \emptyset$이라 하고, $0 < \alpha < 1$인 $\alpha$에 대하여 $f_{r-r_0,\,n-r}$를 $f$보다 큰 곳에서 적분한 값이 $\alpha$가 되는 양수 $f$를 고릅니다. 이 밀도가 연속이고 양수이므로 그런 $f$는 하나 있습니다([[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (9)의 (iii)). $\mathrm{RSS} \ne 0$이고 $F \ge f$인 점 전체의 집합을 기각역으로 하는 검정은 모든 $\theta \in \Theta_0$에서 제1종 오류의 확률이 정확히 $\alpha$입니다. 이것을 선형가설의 **F검정**이라 합니다. $\sigma(\theta)$를 몰라도 기각역을 정할 수 있습니다.
:::

:::example[기울기가 0 이라는 가설]
다섯 점 $t = (0, 1, 3, 4, 7)$에서 $Y = (1, 2, 2, 5, 6)$을 얻고 단순회귀를 하면 $\hat{\beta}_2 = 11/15$, $S_t = 30$, $\mathrm{RSS} = 8/3$, $s^2 = 8/9$입니다. $\beta_2 = 0$이라는 가설에서 $c = (0, 1)$이고 $\lVert w_c \rVert^2 = 1/30$이므로 (4)에 의해
$$
\begin{aligned}
F &= \Bigl(\frac{11}{15}\Bigr)^2 \cdot 30 \cdot \frac98 \\
&= \frac{363}{20} = 18.15
\end{aligned}
$$
입니다. 정의로도 셈해 봅시다. $E_0$은 모든 성분이 같은 벡터의 공간이고 $\overline{Y} = 3.2$이므로 $\mathrm{RSS}_0 = 4.84 + 1.44 + 1.44 + 3.24 + 7.84 = 18.8$입니다. $(18.8 - 8/3)/(8/9) = 18.15$로 같습니다.
:::

:::counterexample[작은 공간이 큰 공간에 들어 있지 않을 때]
$E_0 \subseteq E$라는 조건을 빼 봅시다. $n = 2$에서 $E = \operatorname{span}((1, 0))$, $E_0 = \operatorname{span}((0, 1))$이고 $Y = (0, 1)$이면 $\mathrm{RSS} = 1$이고 $\mathrm{RSS}_0 = 0$입니다. $\mathrm{RSS}_0 - \mathrm{RSS} = -1$이어서 (1)이 깨집니다. F통계량은 한 모형이 다른 모형 안에 들어 있을 때만 두 모형을 견줍니다.
:::

:::counterexample[분산이 집단마다 다를 때]
일원배치에서 집단마다 분산이 다르면 선형모형이 아닙니다. $k = 2$이고 $n_1 = 1$, $n_2 = 2$이며 첫 집단의 분산이 $v$, 둘째 집단의 분산이 $1$이고 두 평균이 같다고 합시다. 모든 관측이 상관없다고 해도 $\mathrm{RSS}$는 둘째 집단에서만 나와서 기댓값이 $1$입니다. $\mathrm{RSS}_0 - \mathrm{RSS} = \tfrac23(\overline{Y}_1 - \overline{Y}_2)^2$의 기댓값은 $\tfrac23(v + \tfrac12)$입니다. $v = 1$이면 $1$로 (1)과 맞지만, $v$가 커지면 두 평균이 같은데도 이 기댓값은 한없이 커집니다.
:::

## 확인 질문

:::check[가설이 거짓일 때도 RSS/σ² 은 카이제곱분포를 따르나요?]
따릅니다. $\mathrm{RSS}$는 $E$에만 따르고 $E_0$과는 관계가 없으므로 [[normal-linear-model|정규 선형모형]]의 (3)이 모든 $\theta$에서 성립합니다. 달라지는 것은 $\mathrm{RSS}_0 - \mathrm{RSS}$이고, 그 기댓값이 $\lVert \mu - \operatorname{proj}_{E_0}\mu \rVert^2$만큼 커집니다.
:::

:::check[E₀ = {0} 이면 F통계량은 무엇을 묻나요?]
$r_0 = 0$이고 $\mathrm{RSS}_0 = \lVert Y \rVert^2$입니다. $F = \dfrac{\lVert \hat{Y} \rVert^2/r}{\mathrm{RSS}/(n - r)}$이고, 가설은 $A\beta(\theta) = 0$, 곧 모든 관측의 평균이 $0$이라는 것입니다.
:::

:::check[두 집단의 평균을 견주면 F통계량은 t분포와 어떻게 이어지나요?]
$k = 2$인 일원배치에서 가설은 $\beta_1(\theta) - \beta_2(\theta) = 0$이라는 방정식 하나입니다. $c = (1, -1)$이고 $\lVert w_c \rVert^2 = 1/n_1 + 1/n_2$이므로, (4)에 의해 $F$는 $\dfrac{\overline{Y}_1 - \overline{Y}_2}{s\sqrt{1/n_1 + 1/n_2}}$의 제곱입니다. 두 평균이 같으면 이 비는 $t_{n-2}$를 따릅니다.
:::
