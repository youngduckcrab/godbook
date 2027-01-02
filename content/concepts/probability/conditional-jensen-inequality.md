---
title: 조건부 옌센 부등식과 제곱 오차가 가장 작은 어림
title_en: "Conditional Jensen Inequality and the Best Mean-Square Approximation"
aliases: ["조건부 옌센 부등식", "조건부 기댓값의 Lᵖ 수축", "조건부 기댓값과 직교사영", "최소제곱 어림", "conditional Jensen inequality", "L^p contraction of conditional expectation", "conditional expectation as an orthogonal projection", "best mean-square predictor"]
kind: theorem
field: probability
msc: ["60A10", "26A51", "60E15"]
level: grad
summary: "볼록함수를 가산 개의 받침 직선의 상한으로 쓰고, 볼록함수의 조건부 기댓값에 대한 부등식을 사건 위의 적분 꼴과 점마다의 꼴로 증명한다. 거기서 조건부 기댓값이 Lᵖ 반노름을 늘리지 않는 것을 얻고, 분산이 있는 확률변수에서는 조건부 기댓값의 판이 제곱 오차의 기댓값을 가장 작게 하는 단 하나의 어림이라는 것을 증명한다."
requires: [conditional-expectation-given-a-sigma-algebra, properties-of-conditional-expectation, probability-space, independence-of-sigma-algebras, lp-seminorm-on-a-probability-space, convex-function, slope-inequalities-for-convex-functions, weighted-am-gm-inequality, rationals-are-countable, rationals-are-dense, continuous-on-closed-interval-is-bounded, borel-sigma-algebra-on-reals, monotone-convergence-theorem-for-integrals, markov-inequality-and-null-integral]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "3장 2.3절 Theorem 2.27, Example 2.28 (p.86), Definition 2.15 (p.82); 4.1.2 (p.90)"
    checked: original
    note: "옌센 부등식은 출처에서 진술하고 증명은 연습으로 남긴다. 이 항목의 증명은 받침 직선을 식으로 정해 가산 개로 줄이는 길이다. 출처의 진술은 (3)에 해당하고, (2)는 볼록함수에 넣은 확률변수의 판을 쓰지 않는 꼴이다. L² 에서 출처는 사영을 정의로 삼고(p.82) 가장 좋은 근사라고 적는다(p.90). 이 항목은 판에서 시작해 (5)로 가장 좋은 근사임을 증명한다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "2.3절 L² 의 해석 (p.26), Theorem 2.3.4 (p.27), 2.5절 Exercise 2.2 (p.34)"
    checked: original
    note: "Theorem 2.3.4 는 옌센 부등식을 증명 없이 적는다. Exercise 2.2 는 Y − E[Y|G] 의 분산이 Y − X(X 는 G-가측)의 분산 이하임을 보이라는 문제이다. 이 항목의 (5)는 분산 대신 제곱의 기댓값으로 적는다. X − E[X|G] 가 G-가측인 확률변수와 직교한다는 것에서 조건부 기댓값을 L² 의 사영으로 읽는 설명은 p.26 에 있다."
  - ref: mathlib4-measure-theoretic-probability
    loc: "MeasureTheory/Function/ConditionalExpectation/CondJensen.lean:163–170"
    checked: original
    note: "라이브러리의 map_condExp_le 는 바나흐 공간의 닫힌 집합 위에서 볼록이고 아래로 반연속인 함수를 다룬다. 이 항목은 실수 전체에서 정의된 볼록함수만 다룬다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathcal{G}$-판은 [[conditional-expectation-given-a-sigma-algebra|σ-대수에 대한 조건부 기댓값]]의 것이고, 확률공간, 확률변수, 기댓값은 [[probability-space|확률공간과 확률변수]]의 것이다. 부분 σ-대수는 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이고, $\mathcal{L}^p(P)$와 $\lVert \cdot \rVert_p$는 [[lp-seminorm-on-a-probability-space|확률공간 위의 Lᵖ 반노름]]의 것이며, 볼록은 [[convex-function|볼록함수]]의 것이다. 아래에서 $(\Omega, \mathcal{F}, P)$는 확률공간, $\mathcal{G}$는 $\mathcal{F}$의 부분 σ-대수, $X$는 적분가능한 확률변수, $Y$는 $X$의 $\mathcal{G}$-판, $f : \mathbb{R} \to \mathbb{R}$는 볼록함수이다.

**받침 직선의 열.** $(r_k)$는 [[rationals-are-countable|유리수 전체는 가산 무한 집합이다]]의 (5)의 유리수의 열거이다. 실수 $c$와 자연수 $k$에 대하여
$$
\begin{aligned}
m_c &= \inf\Bigl\{\frac{f(x) - f(c)}{x - c} : x > c\Bigr\}, \\
\ell_k(x) &= f(r_k) + m_{r_k}(x - r_k)
\end{aligned}
$$
로 둔다.

다음이 성립한다.

1. (가산 개의 받침 직선) 모든 $c$에서 $m_c$는 실수이고, 모든 실수 $x$에서
   $$
   f(x) = \sup\{\ell_k(x) : k \in \mathbb{N}\}
   $$
   이다.
2. (옌센 부등식, 적분 꼴) $f(X)$가 적분가능하면 $f(Y)$는 $\mathcal{G}$-가측이고 적분가능하며, 모든 $A \in \mathcal{G}$에서
   $$
   \mathbb{E}(f(Y); A) \le \mathbb{E}(f(X); A)
   $$
   이다. 특히 $f(\mathbb{E}(X)) \le \mathbb{E}(f(X))$이다.
3. (옌센 부등식, 점마다의 꼴) $f(X)$가 적분가능하고 $W$가 $f(X)$의 $\mathcal{G}$-판이면 거의 확실히 $f(Y) \le W$이다.
4. (Lᵖ 수축) $p$가 $1$ 이상인 실수이고 $X \in \mathcal{L}^p(P)$이면 $Y \in \mathcal{L}^p(P)$이고, 모든 $A \in \mathcal{G}$에서 $\mathbb{E}(|Y|^p; A) \le \mathbb{E}(|X|^p; A)$이다. 특히 $\lVert Y \rVert_p \le \lVert X \rVert_p$이다.
5. (제곱 오차가 가장 작은 어림) $X \in \mathcal{L}^2(P)$라 하자.
   - (i) (직교) $\mathcal{L}^2(P)$에 드는 모든 $\mathcal{G}$-가측 $Z$에서 $ZX$와 $ZY$는 적분가능하고 $\mathbb{E}(Z(X - Y)) = 0$이다.
   - (ii) (피타고라스) 그런 $Z$에서
     $$
     \begin{aligned}
     &\mathbb{E}\bigl((X - Z)^2\bigr) \\
     &\quad = \mathbb{E}\bigl((X - Y)^2\bigr) \\
     &\qquad + \mathbb{E}\bigl((Y - Z)^2\bigr)
     \end{aligned}
     $$
     이다. 따라서 $\mathbb{E}((X - Y)^2) \le \mathbb{E}((X - Z)^2)$이고, 등호는 정확히 거의 확실히 $Z = Y$일 때 성립한다.
   - (iii) (거꾸로) $V \in \mathcal{L}^2(P)$가 $\mathcal{G}$-가측이고, $\mathcal{L}^2(P)$에 드는 모든 $\mathcal{G}$-가측 $Z$에서 $\mathbb{E}((X - V)^2) \le \mathbb{E}((X - Z)^2)$이면 $V$는 $X$의 $\mathcal{G}$-판이다. 여기서는 $X$의 $\mathcal{G}$-판 $Y$가 주어졌다는 것을 쓰지 않는다.
:::

:::english
Let $(\Omega, \mathcal{F}, P)$ be a probability space, $\mathcal{G}$ a sub-σ-algebra of $\mathcal{F}$, $X$ an integrable random variable, $Y$ a $\mathcal{G}$-version of $X$ and $f : \mathbb{R} \to \mathbb{R}$ a convex function. Let $(r_k)$ be the fixed enumeration of the rationals, and put $m_c = \inf\{(f(x) - f(c))/(x - c) : x > c\}$ and $\ell_k(x) = f(r_k) + m_{r_k}(x - r_k)$.

1. Each $m_c$ is a real number, and $f(x) = \sup\{\ell_k(x) : k \in \mathbb{N}\}$ for all real $x$.
2. If $f(X)$ is integrable, then $f(Y)$ is $\mathcal{G}$-measurable and integrable, and $\mathbb{E}(f(Y); A) \le \mathbb{E}(f(X); A)$ for all $A \in \mathcal{G}$. In particular $f(\mathbb{E}(X)) \le \mathbb{E}(f(X))$.
3. If $f(X)$ is integrable and $W$ is a $\mathcal{G}$-version of $f(X)$, then $f(Y) \le W$ almost surely.
4. If $p \ge 1$ is real and $X \in \mathcal{L}^p(P)$, then $Y \in \mathcal{L}^p(P)$ and $\mathbb{E}(|Y|^p; A) \le \mathbb{E}(|X|^p; A)$ for all $A \in \mathcal{G}$. In particular $\lVert Y \rVert_p \le \lVert X \rVert_p$.
5. Let $X \in \mathcal{L}^2(P)$. (i) For every $\mathcal{G}$-measurable $Z \in \mathcal{L}^2(P)$ the products $ZX$ and $ZY$ are integrable and $\mathbb{E}(Z(X - Y)) = 0$. (ii) For such $Z$, $\mathbb{E}((X - Z)^2) = \mathbb{E}((X - Y)^2) + \mathbb{E}((Y - Z)^2)$. Hence $\mathbb{E}((X - Y)^2) \le \mathbb{E}((X - Z)^2)$, with equality exactly when $Z = Y$ almost surely. (iii) If $V \in \mathcal{L}^2(P)$ is $\mathcal{G}$-measurable and $\mathbb{E}((X - V)^2) \le \mathbb{E}((X - Z)^2)$ for every $\mathcal{G}$-measurable $Z \in \mathcal{L}^2(P)$, then $V$ is a $\mathcal{G}$-version of $X$. Here it is not used that a $\mathcal{G}$-version $Y$ of $X$ is given.
:::

## 직관

아래로 늘어진 밧줄 모양의 그래프를 생각합시다. 이 그래프는 아래에서 받치는 곧은 막대 여러 개로 나타낼 수 있습니다. 어느 점에서나 막대 가운데 가장 높은 것의 높이가 밧줄의 높이입니다. 곧은 막대, 곧 일차식에서는 조건부 기댓값이 그대로 옮겨집니다. 막대마다 $\ell_k(Y)$는 $\ell_k(X)$의 판이고 $\ell_k(X)$는 $f(X)$ 이하이므로, 가장 높은 막대를 골라도 $f(X)$의 평균을 넘지 못합니다.

막대가 가산 개라는 것이 중요합니다. 점마다 막대 하나를 쓰면 막대가 셀 수 없이 많아져, 확률이 $0$인 예외를 모두 모은 것의 확률을 말할 수 없습니다. 유리수인 점에서만 막대를 대도 그래프를 다시 얻는다는 것이 (1)입니다.

(5)는 조건부 기댓값을 기하로 보는 눈입니다. 조명을 바로 위에서 비추면 막대기의 그림자는 바닥의 점 가운데 막대기 끝에서 가장 가까운 곳에 생깁니다. $X$가 막대기의 끝, $\mathcal{G}$-가측인 함수들이 바닥, $Y$가 그림자입니다. $X - Y$가 바닥과 직각이라는 것이 (i)이고, 직각삼각형의 세 변의 관계가 (ii)입니다.

## 증명

:::idea
(2)에서는 처음 $n$개의 받침 직선의 최댓값을 $Y$에 넣고, 어느 직선이 가장 높은지에 따라 사건을 나눈다. 조각마다 일차식이므로 $Y$를 $X$로 바꿀 수 있다. 그런 다음 $n$을 키운다.
:::

:::hint
$|x|^p$가 볼록임은 영 부등식에서 $c$를 지나는 받침 직선을 찾으면 된다. 받침 직선이 점마다 있는 함수는 왜 볼록인가?
:::

:::hint
(5)의 (iii)에서는 $Z = V + t\chi_A$를 넣고 $t$의 부호를 바꾸어 보라.
:::

:::proof
**(1)** $q_c(x) = (f(x) - f(c))/(x - c)$로 쓰자. [[slope-inequalities-for-convex-functions|볼록함수의 기울기 부등식과 연속]]의 (2)에 의해 $q_c$는 단조증가이다. $y < c < x$이면 $q_c(y) \le q_c(x)$이므로 $m_c$는 실수이고
$$
q_c(y) \le m_c \le q_c(x)
$$
이다. 분모를 곱하면 모든 $x$에서 $f(c) + m_c(x - c) \le f(x)$이다. 따라서 모든 $k$에서 $\ell_k(x) \le f(x)$이다.

$x$를 고정하자. $f$는 같은 항목의 (4)에 의해 연속이므로 구간 $[x - 2, x + 1]$에서 $|f| \le K$인 실수 $K$가 있다([[continuous-on-closed-interval-is-bounded|닫힌구간 위의 연속함수는 유계이다]]). $x - 1 < r_k < x$이면 $q_{r_k}(x - 2)$와 $q_{r_k}(x + 1)$의 분모의 절댓값이 $1$보다 크므로 $|m_{r_k}| \le 2K$이고
$$
\ell_k(x) \ge f(r_k) - 2K(x - r_k)
$$
이다. [[rationals-are-dense|유리수의 조밀성]]에 의해 $r_k$를 $x$에 얼마든지 가깝게 잡을 수 있고 $f$가 연속이므로, $\varepsilon > 0$마다 $\ell_k(x) > f(x) - \varepsilon$인 $k$가 있다.

**(2)** $f$는 연속이므로 $f(X)$는 확률변수이고 $f(Y)$는 $\mathcal{G}$-가측이다([[borel-sigma-algebra-on-reals|ℝ 의 보렐 σ-대수]]의 (5)). $g_n = \max\{\ell_1(Y), \dots, \ell_n(Y)\}$라 하고, $k \le n$마다 $B_k$를 $\ell_k(Y) = g_n$이고 $i < k$인 모든 $i$에서 $\ell_i(Y) < g_n$인 점 전체라 하자. $B_1, \dots, B_n$은 서로소인 $\mathcal{G}$의 원소이고 합집합은 $\Omega$이다. [[properties-of-conditional-expectation|조건부 기댓값의 성질]]의 (1)에 의해 $\ell_k(Y)$는 $\ell_k(X)$의 $\mathcal{G}$-판이므로, $A \in \mathcal{G}$이면
$$
\begin{aligned}
\mathbb{E}(g_n; A) &= \sum_{k=1}^{n} \mathbb{E}(\ell_k(Y); A \cap B_k) \\
&= \sum_{k=1}^{n} \mathbb{E}(\ell_k(X); A \cap B_k) \\
&\le \mathbb{E}(f(X); A)
\end{aligned}
$$
이다. $g_n - g_1$은 $0$ 이상이고 (1)에 의해 커지면서 $f(Y) - g_1$로 수렴한다. [[monotone-convergence-theorem-for-integrals|적분의 단조 수렴 정리]]의 (1)에 의해
$$
\begin{aligned}
&\mathbb{E}(f(Y) - g_1; A) \\
&\quad \le \mathbb{E}(f(X); A) - \mathbb{E}(g_1; A)
\end{aligned}
$$
이다. $A = \Omega$이면 오른쪽이 실수이므로 $f(Y)$는 적분가능하고, $\mathbb{E}(g_1; A)$를 더하면 부등식을 얻는다. 마지막 문장은 $\mathcal{G} = \{\emptyset, \Omega\}$, $Y = \mathbb{E}(X)$, $A = \Omega$인 경우이다.

**(3)** $A = \{f(Y) > W\}$는 $\mathcal{G}$의 원소이고 (2)에 의해
$$
\begin{aligned}
&\mathbb{E}(f(Y) - W; A) \\
&\quad \le \mathbb{E}(f(X); A) - \mathbb{E}(W; A) = 0
\end{aligned}
$$
이다. [[markov-inequality-and-null-integral|마르코프 부등식과 적분이 0 인 함수]]의 (3)에 의해 $P(A) = 0$이다.

**(4)** $x$에서의 값이 $|x|^p$인 함수가 볼록이면 (2)로 끝난다. $p = 1$이면 절댓값의 삼각부등식이다. $p > 1$이라 하고 $c$를 실수라 하자. $q = p/(p - 1)$로 두고 [[weighted-am-gm-inequality|가중 산술–기하 평균 부등식과 횔더 부등식]]의 (3)을 $|x|$와 $|c|^{p-1}$에 쓴 뒤 $p$를 곱하면
$$
p\,|x|\,|c|^{p-1} \le |x|^p + (p - 1)|c|^p
$$
이다. $c > 0$이면 $s = pc^{p-1}$, $c < 0$이면 $s = -p|c|^{p-1}$, $c = 0$이면 $s = 0$으로 두자. $sx \le p|x||c|^{p-1}$이고 $sc = p|c|^p$이므로 모든 $x$에서
$$
|c|^p + s(x - c) \le |x|^p
$$
이다. $c = (1 - t)x + ty$($0 \le t \le 1$)로 두고 이 부등식을 $x$와 $y$에서 쓴 것에 $1 - t$와 $t$를 곱해 더하면 $s$가 있는 항이 없어지고 $|c|^p \le (1 - t)|x|^p + t|y|^p$이다.

**(5)** (i) (4)에 의해 $Y \in \mathcal{L}^2(P)$이다. $ZX$와 $ZY$는 확률공간 위의 Lᵖ 반노름의 (1)에 의해 적분가능하고, 조건부 기댓값의 성질의 (4)에 의해 $\mathbb{E}(ZX) = \mathbb{E}(ZY)$이다.

(ii) $Y - Z$는 $\mathcal{G}$-가측이고 $\mathcal{L}^2(P)$에 든다. $X - Z = (X - Y) + (Y - Z)$를 제곱하면 가운데 항의 기댓값이 (i)에 의해 $0$이다. $\mathbb{E}((Y - Z)^2) = 0$인 것은 정확히 거의 확실히 $Y = Z$일 때이다.

(iii) $A \in \mathcal{G}$이고 $t$가 실수라 하자. $Z = V + t\chi_A$를 가정에 넣으면
$$
0 \le -2t\,\mathbb{E}(X - V; A) + t^2P(A)
$$
이다. $a = \mathbb{E}(X - V; A)$라 하고 $t = a$를 넣으면 $2a^2 \le a^2P(A) \le a^2$이므로 $a = 0$이다. $V$는 $\mathcal{G}$-가측이고 적분가능하므로 $X$의 $\mathcal{G}$-판이다.
:::

## 예시와 반례

:::example[주사위에서 제곱 오차 재기]
공정한 주사위의 눈을 $X$, $\mathcal{G}$를 홀짝으로 정해지는 네 사건 전체라 합시다. 홀수에서 $3$, 짝수에서 $4$인 $Y$가 $X$의 $\mathcal{G}$-판입니다. $X - Y$의 값은 차례로 $-2, -2, 0, 0, 2, 2$이므로 $\mathbb{E}((X - Y)^2) = 8/3$입니다. 상수 $Z = 7/2$을 쓰면 $\mathbb{E}((X - Z)^2) = 35/12$이고, $\mathbb{E}((Y - Z)^2) = 1/4$이어서 $8/3 + 1/4 = 35/12$이 맞습니다.
:::

:::example[양수 부분에 쓰기]
$f(x) = \max\{x, 0\}$은 볼록입니다. $X$가 적분가능하면 $X^{+}$도 적분가능하므로 (2)에 의해 모든 $A \in \mathcal{G}$에서 $\mathbb{E}(Y^{+}; A) \le \mathbb{E}(X^{+}; A)$입니다. 판의 양수 부분은 평균적으로 원래 확률변수의 양수 부분보다 크지 않습니다.
:::

:::counterexample[볼록이 아니면 (2)의 부등식이 깨지는 경우]
$f(x) = -x^2$이라 하고, $X$가 확률 $1/2$씩으로 $1$과 $-1$이라 합시다. $\mathcal{G} = \{\emptyset, \Omega\}$이면 $Y = 0$이고 $\mathbb{E}(f(Y)) = 0$입니다. 그러나 $\mathbb{E}(f(X)) = -1$이므로 부등호가 반대입니다.
:::

## 확인 질문

:::check[(5)의 (ii)에서 $Z$가 $\mathcal{G}$-가측이라는 가정을 빼면 어떻게 되는가?]
$Z = X$를 넣을 수 있어 왼쪽이 $0$이 됩니다. $X$가 $\mathcal{G}$-가측인 함수와 거의 확실히 같지 않으면 $\mathbb{E}((X - Y)^2) > 0$이므로 등식이 깨집니다. $Y$는 $\mathcal{G}$의 정보로 계산할 수 있는 것들 가운데에서 가장 좋은 어림입니다.
:::

:::check[(4)에서 $p = 1$, $A = \Omega$이면 무엇인가?]
$\mathbb{E}(|Y|) \le \mathbb{E}(|X|)$입니다. 조건부 기댓값의 성질의 (2)의 (iii)에서 이미 본 부등식이고, 볼록함수 $|x|$에 (2)를 쓴 것과 같습니다.
:::
