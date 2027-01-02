---
title: 확률변수에 대한 조건부 기댓값
title_en: "Conditional Expectation Given a Random Variable"
aliases: ["회귀함수", "X 의 값이 주어졌을 때의 조건부 기댓값", "확률변수가 생성한 σ-대수의 조건부 기댓값", "regression function", "conditional expectation given random variables"]
kind: theorem
field: probability
msc: ["60A10", "62J02"]
level: grad
summary: "확률변수들이 생성한 σ-대수가 유리수로 정한 사건의 열로 생성된다는 것을 보여 조건부 기댓값의 정해진 판을 얻는다. 유한 개의 확률변수에 대해서는 분포 쪽에서 보렐 함수를 먼저 만들어 그 함수에 확률변수를 넣은 것이 판임을 증명한다. 값이 열에 드는 경우의 식과, 이 함수가 제곱 오차가 가장 작은 예측이라는 것도 다룬다."
requires: [conditional-expectation-given-a-sigma-algebra, conditional-jensen-inequality, probability-space, independence-of-sigma-algebras, generated-sigma-algebra, law-of-a-random-variable, lp-seminorm-on-a-probability-space, density-of-a-dominated-measure, pairing-of-natural-numbers, rationals-are-countable, rationals-are-dense, integrable-function-for-a-measure, termwise-integration-of-nonnegative-series, measure-zero-and-almost-everywhere]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "2장 2.4절 Proposition 2.2 (p.33–34); 3장 2.2절 Definition 2.5, Remark 2.6 (p.81), 2.3절 Theorem 2.10, Remark 2.14 (p.82); 3장 4절 Remark 4.2 (p.89), Remark 4.5, 4.1.2 (p.90)"
    checked: original
    note: "출처는 σ(Y₁, …, Y_p)-가측인 확률변수가 ϕ(Y₁, …, Y_p) 꼴이라는 것을 써서 조건부 기댓값을 확률변수의 함수로 적는다(p.90). 이 항목은 분포 쪽에서 함수 g 를 먼저 만들고 g(X) 가 판임을 확인하며, 가측인 확률변수를 X 의 함수로 쓰는 것은 거의 확실한 꼴로 (3)에 둔다. (4)는 출처 Definition 2.5(p.81)와 같은 꼴이다. 예시 '부호를 잃어버린 경우'는 출처 Remark 4.2(p.89)와 같은 발상이다. 출처는 정규분포를 따르는 Z 와 |Z| 에서 조건부 기댓값이 0 임을 적는다. 반례 '한 점에서의 값을 말할 수 없는 경우'는 출처 Remark 4.5(p.90)가 적는 기호 E[h(X) | Y = y] 의 문제와 같은 물음이다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "2.3절 (2.2) (p.26), Example 2.3.2 (p.26–27); 2.5절 Exercise 2.6 (p.34)"
    checked: original
    note: "(2.2)는 E[X|Y] 를 ψ(y) = E[X|Y = y] 에 Y 를 넣은 것으로 적는다. Exercise 2.6 은 h(X, Y) 와 f(X) 의 차의 제곱의 기댓값을 가장 작게 하는 함수 f 가 조건부 기댓값임을 변분으로 보이라는 문제이다. 이 항목의 (5)에 해당한다."
  - ref: mathlib4-measure-theoretic-probability
    loc: "MeasureTheory/Function/FactorsThrough.lean:52–56"
    checked: original
    note: "라이브러리의 exists_eq_measurable_comp 는 f 로 당겨 온 σ-대수에 가측인 함수를 모든 점에서 h ∘ f 로 쓴다. 이 항목의 (3)은 확률 하나를 두고 거의 확실한 등식으로 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathcal{G}$-판과 $\mathbb{E}_C(Z)$는 [[conditional-expectation-given-a-sigma-algebra|σ-대수에 대한 조건부 기댓값]]의 것이고, 확률공간과 확률변수는 [[probability-space|확률공간과 확률변수]]의 것이다. $\sigma(X_i : i \in J)$와 $\sigma(X_1, \dots, X_d)$는 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이고, 분포 $P_{\vec{X}}$와 $\mathscr{B}(\mathbb{R}^d)$는 [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 것이며, $\mathcal{L}^2(P)$는 [[lp-seminorm-on-a-probability-space|확률공간 위의 Lᵖ 반노름]]의 것이다. $\sigma(\mathcal{C})$는 [[generated-sigma-algebra|생성한 σ-대수]]의 것이고, $P_{\vec{X}}$-거의 어디서나는 [[measure-zero-and-almost-everywhere|측도가 0 인 집합과 μ-거의 어디서나]]의 것이다. $\kappa_1$, $\kappa_2$는 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 것이고, $(r_k)$는 [[rationals-are-countable|유리수 전체는 가산 무한 집합이다]]의 (5)의 유리수의 열거이다. 아래에서 $(\Omega, \mathcal{F}, P)$는 확률공간, $d$는 자연수, $X_1, \dots, X_d$는 확률변수, $\vec{X} = (X_1, \dots, X_d) : \Omega \to \mathbb{R}^d$, $\sigma(\vec{X}) = \sigma(X_1, \dots, X_d)$이고 $Z$는 적분가능한 확률변수이다.

다음이 성립한다.

1. (생성하는 열) $J \subseteq \mathbb{N}$이고 $(X_i)$가 확률변수열이라 하자. 자연수 $k$마다 $i = \kappa_1(k)$가 $J$의 원소이면 $C_k = \{X_i \le r_{\kappa_2(k)}\}$, 아니면 $C_k = \Omega$로 두고 $C = (C_k)$라 하자. 그러면 $\sigma(X_i : i \in J) = \sigma(\{C_k : k \in \mathbb{N}\})$이다. 따라서 $\mathbb{E}_C(Z)$는 $Z$의 $\sigma(X_i : i \in J)$-판이다.
2. ($\vec{X}$의 함수로 쓰기) $P$, $\vec{X}$, $Z$로 정해지는 $\mathscr{B}(\mathbb{R}^d)$-가측함수 $g : \mathbb{R}^d \to \mathbb{R}$가 있어 다음이 성립한다.
   - (i) $g$는 $P_{\vec{X}}$-적분가능하고, 모든 $B \in \mathscr{B}(\mathbb{R}^d)$에서
     $$
     \int_B g\,dP_{\vec{X}} = \mathbb{E}(Z; \vec{X} \in B)
     $$
     이다.
   - (ii) $\mathscr{B}(\mathbb{R}^d)$-가측함수 $g' : \mathbb{R}^d \to \mathbb{R}$에 대하여 다음은 서로 같은 말이다. (a) $g'(\vec{X})$는 $Z$의 $\sigma(\vec{X})$-판이다. (b) $g'$은 (i)의 조건을 만족한다. (c) $P_{\vec{X}}$-거의 어디서나 $g' = g$이다. 특히 $g(\vec{X})$는 $Z$의 $\sigma(\vec{X})$-판이다.
   - (iii) $0 \le Z$이면 모든 점에서 $0 \le g$이고, $0 \le Z \le 1$이면 모든 점에서 $0 \le g \le 1$이다.
   - (iv) 적분가능한 확률변수의 열 $(Z_i)$가 주어지면, $i$번째 항이 $Z_i$에서 정해지는 $g$인 함수열이 정해진다.
3. ($\sigma(\vec{X})$-가측인 확률변수) $Y$가 $\sigma(\vec{X})$-가측인 확률변수이면 거의 확실히 $Y = g(\vec{X})$인 $\mathscr{B}(\mathbb{R}^d)$-가측함수 $g : \mathbb{R}^d \to \mathbb{R}$가 있다.
4. (값이 열에 드는 경우) $(x_k)$가 서로 다른 점으로 된 $\mathbb{R}^d$의 열이고 모든 $\omega$에서 $\vec{X}(\omega)$가 어느 $x_k$와 같다고 하자. $P(\vec{X} = x_k) > 0$인 $k$에서
   $$
   g(x_k) = \frac{\mathbb{E}(Z; \vec{X} = x_k)}{P(\vec{X} = x_k)}
   $$
   이고 그 밖의 점에서 $0$인 함수 $g$를 쓰면 $g(\vec{X})$는 $Z$의 $\sigma(\vec{X})$-판이다.
5. (가장 좋은 예측) $Z \in \mathcal{L}^2(P)$이고 $g(\vec{X})$가 $Z$의 $\sigma(\vec{X})$-판이라 하자. $\varphi : \mathbb{R}^d \to \mathbb{R}$가 $\mathscr{B}(\mathbb{R}^d)$-가측이고 $\varphi(\vec{X}) \in \mathcal{L}^2(P)$이면
   $$
   \begin{aligned}
   &\mathbb{E}\bigl((Z - g(\vec{X}))^2\bigr) \\
   &\quad \le \mathbb{E}\bigl((Z - \varphi(\vec{X}))^2\bigr)
   \end{aligned}
   $$
   이고, 등호는 정확히 $P_{\vec{X}}$-거의 어디서나 $\varphi = g$일 때 성립한다.

(2)의 $g$에 대하여 $g(x)$를 $\vec{X} = x$일 때 $Z$의 조건부 기댓값이라고 읽기도 한다. $P(\vec{X} = x) = 0$인 점 하나에서의 값은 (ii)의 조건으로 정해지지 않는다.
:::

:::english
Let $(\Omega, \mathcal{F}, P)$ be a probability space, $X_1, \dots, X_d$ random variables, $\vec{X} = (X_1, \dots, X_d)$, $\sigma(\vec{X}) = \sigma(X_1, \dots, X_d)$, $Z$ an integrable random variable and $(r_k)$ the fixed enumeration of the rationals.

1. Let $J \subseteq \mathbb{N}$ and let $(X_i)$ be a sequence of random variables. Put $C_k = \{X_i \le r_{\kappa_2(k)}\}$ if $i = \kappa_1(k) \in J$ and $C_k = \Omega$ otherwise, and $C = (C_k)$. Then $\sigma(X_i : i \in J) = \sigma(\{C_k : k \in \mathbb{N}\})$; hence $\mathbb{E}_C(Z)$ is a $\sigma(X_i : i \in J)$-version of $Z$.
2. There is a Borel function $g : \mathbb{R}^d \to \mathbb{R}$, determined by $P$, $\vec{X}$ and $Z$, such that: (i) $g$ is $P_{\vec{X}}$-integrable and $\int_B g\,dP_{\vec{X}} = \mathbb{E}(Z; \vec{X} \in B)$ for all $B \in \mathscr{B}(\mathbb{R}^d)$; (ii) for a Borel function $g' : \mathbb{R}^d \to \mathbb{R}$ the following are equivalent: (a) $g'(\vec{X})$ is a $\sigma(\vec{X})$-version of $Z$; (b) $g'$ satisfies (i); (c) $g' = g$ $P_{\vec{X}}$-a.e.; in particular $g(\vec{X})$ is a $\sigma(\vec{X})$-version of $Z$; (iii) if $0 \le Z$ then $0 \le g$ everywhere, and if $0 \le Z \le 1$ then $0 \le g \le 1$ everywhere; (iv) a sequence $(Z_i)$ of integrable random variables determines the sequence of the corresponding functions $g$.
3. If $Y$ is a $\sigma(\vec{X})$-measurable random variable, there is a Borel function $g : \mathbb{R}^d \to \mathbb{R}$ with $Y = g(\vec{X})$ almost surely.
4. Let $(x_k)$ be a sequence of distinct points of $\mathbb{R}^d$ such that $\vec{X}(\omega)$ is one of the $x_k$ for every $\omega$. Let $g(x_k) = \mathbb{E}(Z; \vec{X} = x_k)/P(\vec{X} = x_k)$ if $P(\vec{X} = x_k) > 0$ and $g = 0$ at all other points. Then $g(\vec{X})$ is a $\sigma(\vec{X})$-version of $Z$.
5. Let $Z \in \mathcal{L}^2(P)$ and let $g(\vec{X})$ be a $\sigma(\vec{X})$-version of $Z$. If $\varphi : \mathbb{R}^d \to \mathbb{R}$ is Borel and $\varphi(\vec{X}) \in \mathcal{L}^2(P)$, then $\mathbb{E}((Z - g(\vec{X}))^2) \le \mathbb{E}((Z - \varphi(\vec{X}))^2)$, with equality exactly when $\varphi = g$ $P_{\vec{X}}$-a.e.

We also read $g(x)$ in (2) as the conditional expectation of $Z$ given $\vec{X} = x$. The value at a single point $x$ with $P(\vec{X} = x) = 0$ is not determined by the conditions in (ii).
:::

## 직관

키 $X$를 보고 몸무게 $Z$를 어림한다고 합시다. 우리가 바라는 것은 표 하나입니다. 표에는 키 $x$마다 어림값 $g(x)$가 적혀 있고, 사람을 만나면 키를 재어 $g(X)$를 읽습니다. 이 항목은 $\sigma(X)$가 주어졌을 때의 조건부 기댓값이 바로 이런 표를 읽는 것임을 보입니다.

키가 정확히 $x$인 사람의 확률은 $0$일 수 있으므로 "키가 $x$인 사람의 평균 몸무게"를 나누기로 구할 수는 없습니다. 대신 키의 범위 $B$마다 $g$의 평균이 그 범위에 드는 사람들의 몸무게의 평균과 맞도록 표를 만듭니다. 그래서 표의 한 칸은 마음대로 바꿀 수 있어도, 표 전체는 키의 분포로 보아 측도가 $0$인 집합을 빼고 하나로 정해집니다.

표를 만드는 일은 $\Omega$가 아니라 키의 수직선 $\mathbb{R}$ 위에서 합니다. 수직선의 보렐 집합은 유리수 끝점의 반직선들로 생성되므로 밀도를 식으로 만들 수 있습니다. 먼저 $\Omega$ 위에서 판을 구해 그것이 $X$의 함수임을 보이는 길보다, 이쪽이 $\sigma(X)$의 사건이 어떻게 생겼는지를 덜 알아도 됩니다.

## 증명

:::idea
$\mathbb{R}^d$ 위의 측도 $P_{\vec{X}}$와 $B$에서의 값이 $\mathbb{E}(Z; \vec{X} \in B)$인 함수를 견주어 $g$를 만든다. $g(\vec{X})$가 판인지는 $\{\vec{X} \in R_c\}$ 꼴의 사건에서만 확인하면 된다.
:::

:::hint
$\mathbb{R}^d$의 보렐 σ-대수를 생성하는 집합의 열을 하나 적어 보라. $0 \le Z \le 1$이면 $B$에서의 값이 $\mathbb{E}(Z; \vec{X} \in B)$인 측도는 $P_{\vec{X}}$ 이하이다.
:::

:::proof
**(1)** $C_k$는 모두 $\sigma(X_i : i \in J)$의 원소이다. 거꾸로 $i \in J$이고 $c$가 실수이면 [[rationals-are-dense|유리수의 조밀성]]에 의해 $\{X_i \le c\}$는 $r_j > c$인 모든 $j$에 걸친 $\{X_i \le r_j\}$의 교집합이고, $\{X_i \le r_j\}$는 $\kappa_1(k) = i$, $\kappa_2(k) = j$인 $C_k$이다. 그러므로 $\{X_i \le c\}$가 $C_k$들이 생성한 σ-대수에 든다. 둘째 문장은 σ-대수에 대한 조건부 기댓값의 (4)이다.

**(2)** 자연수 $k$마다 $\kappa_1(k) = i \le d$이면 $G_k = \{x \in \mathbb{R}^d : x_i \le r_{\kappa_2(k)}\}$, 아니면 $G_k = \mathbb{R}^d$로 둔다. 확률변수의 분포와 변수 바꾸기의 (5)의 (i)에 의해 $G_k$는 보렐 집합이다. 모든 $R_c$는 (1)과 같이 $G_k$들의 가산 교집합이므로 $(G_k)$는 $\mathscr{B}(\mathbb{R}^d)$를 생성한다.

$Z \ge 0$이라 하자. 자연수 $k$마다 $Z^{(k)} = \min\{Z, k\} - \min\{Z, k - 1\}$로 두면 $0 \le Z^{(k)} \le 1$이고, $B \in \mathscr{B}(\mathbb{R}^d)$에서의 값이
$$
\nu_k(B) = \mathbb{E}(Z^{(k)}; \vec{X} \in B)
$$
인 $\nu_k$는 측도이며 $\nu_k(B) \le P_{\vec{X}}(B)$이다. 확률공간 $(\mathbb{R}^d, \mathscr{B}(\mathbb{R}^d), P_{\vec{X}})$에서 $(G_k)$가 주는 $\nu_k$의 밀도를 $h_k$라 하자([[density-of-a-dominated-measure|열로 생성된 σ-대수 위의 밀도]]의 (1)과 (4)). 모든 $k$에 걸친 $h_k(x)$의 합이 유한하면 그 합을, $\infty$이면 $0$을 $g(x)$로 정한다. [[termwise-integration-of-nonnegative-series|0 이상인 함수항 급수의 항별 적분]]의 (1)에 의해
$$
\begin{aligned}
&\int_B \sum_{k=1}^{\infty} h_k\,dP_{\vec{X}} = \sum_{k=1}^{\infty} \nu_k(B) \\
&\quad = \mathbb{E}(Z; \vec{X} \in B) < \infty
\end{aligned}
$$
이므로 [[integrable-function-for-a-measure|μ-적분가능한 함수와 그 적분]]의 (8)에 의해 (i)이 성립한다. 일반의 $Z$에서는 $Z^{+}$와 $Z^{-}$에서 만든 두 함수의 차를 $g$로 한다. $Z \ge 0$이면 $Z^{-}$에서 만든 함수가 모든 점에서 $0$이므로 두 정의가 맞는다. (iii)은 $h_k \ge 0$이라는 것과, $0 \le Z \le 1$이면 $k \ge 2$에서 $Z^{(k)} = 0$이어서 $g = h_1$이라는 것이다. 모두 식으로 정했으므로 (iv)가 성립한다.

(ii) (b)이면 (a)이다. $g'(\vec{X})$는 σ-대수의 독립의 (6)의 (ii)에 의해 $\sigma(\vec{X})$-가측이고, 변수 바꾸기의 (2)의 (ii)에 의해 적분가능하며 모든 $B$에서
$$
\begin{aligned}
&\mathbb{E}(g'(\vec{X}); \vec{X} \in B) \\
&\quad = \int_B g'\,dP_{\vec{X}} = \mathbb{E}(Z; \vec{X} \in B)
\end{aligned}
$$
이다. $c \in \mathbb{R}^d$인 $\{\vec{X} \in R_c\}$ 꼴의 사건 전체는 π-계이다. $\{X_i \le a\}$는 $i$번째 좌표가 $a$이고 나머지 좌표가 $n$인 $c$에서의 $\{\vec{X} \in R_c\}$를 모든 자연수 $n$에 걸쳐 합한 것이므로, 이 π-계는 $\sigma(\vec{X})$를 생성한다. $\Omega = \{\vec{X} \in \mathbb{R}^d\}$에서도 등식이 성립하므로 σ-대수에 대한 조건부 기댓값의 (2)에 의해 $g'(\vec{X})$는 판이다.

(a)이면 (c)이다. 방금 보인 것에 의해 $g(\vec{X})$도 판이므로 유일성에 의해 거의 확실히 $g'(\vec{X}) = g(\vec{X})$이고, $P_{\vec{X}}(\{g' \ne g\}) = P(g'(\vec{X}) \ne g(\vec{X})) = 0$이다. (c)이면 두 함수의 적분이 모든 $B$에서 같으므로 (b)이다.

**(3)** $U = \tfrac12\bigl(1 + Y/(1 + |Y|)\bigr)$는 $\sigma(\vec{X})$-가측이고 $0 < U < 1$이다. $U$는 자신의 $\sigma(\vec{X})$-판이므로 (2)에 의해 거의 확실히 $U = g_0(\vec{X})$인 보렐 가측함수 $g_0$이 있다. $v = 2g_0(x) - 1$이라 할 때 $|v| < 1$이면 $g(x) = v/(1 - |v|)$, 아니면 $g(x) = 0$으로 둔다. $v = y/(1 + |y|)$이면 $v/(1 - |v|) = y$이므로 거의 확실히 $g(\vec{X}) = Y$이다.

**(4)** $D_k = \{\vec{X} = x_k\}$는 서로소이고 합집합이 $\Omega$이며 $\sigma(\vec{X})$의 원소이다. $\{X_i \le c\}$는 $i$번째 좌표가 $c$ 이하인 $x_k$에서의 $D_k$들의 합집합이므로 $\sigma(\vec{X}) = \sigma(\{D_k : k \in \mathbb{N}\})$이다. $g(\vec{X})$는 σ-대수에 대한 조건부 기댓값의 (3)의 함수이다. $g$는 한 점 집합 가산 개에서만 $0$이 아닐 수 있으므로 보렐 가측이다.

**(5)** $\varphi(\vec{X})$는 $\sigma(\vec{X})$-가측이므로 [[conditional-jensen-inequality|조건부 옌센 부등식과 제곱 오차가 가장 작은 어림]]의 (5)의 (ii)에 의해 부등식이 성립하고, 등호는 정확히 거의 확실히 $\varphi(\vec{X}) = g(\vec{X})$일 때 성립한다. 이것은 $P_{\vec{X}}(\{\varphi \ne g\}) = 0$이라는 것이다.
:::

## 예시와 반례

:::example[두 주사위의 합]
공정한 주사위 두 개의 눈을 $X$, $X'$이라 하고 $Z = X + X'$이라 합시다. $1 \le x \le 6$인 자연수 $x$에서 $P(X = x) = 1/6$이고 $\mathbb{E}(Z; X = x) = (x + 7/2)/6$이므로 (4)에서 $g(x) = x + 7/2$입니다. 거꾸로 합 $Z$를 보고 $X$를 어림하면 $\mathbb{E}(X; Z = z)/P(Z = z) = z/2$입니다.
:::

:::example[부호를 잃어버린 경우]
$X$가 $-1, 0, 1, 2$를 확률 $1/4$씩으로 갖고 $T = X^2$이라 합시다. $T$의 값은 $0, 1, 4$입니다. $T = 1$이면 $X$가 $1$인지 $-1$인지 알 수 없으므로 $g(1) = 0$이고, $g(0) = 0$, $g(4) = 2$입니다. $g(T)$는 $X$의 $\sigma(T)$-판입니다.
:::

:::counterexample[한 점에서의 값을 말할 수 없는 경우]
모든 실수 $x$에서 $P(X = x) = 0$인 확률변수 $X$를 생각합시다. (2)의 $g$를 점 $x_0$ 하나에서 다른 수로 바꾼 함수도 (ii)의 조건을 만족합니다. 그래서 "$X = x_0$일 때의 조건부 기댓값은 $g(x_0)$이다"라는 말은 함수 $g$ 하나를 정해 놓았을 때에만 뜻이 있습니다.
:::

## 확인 질문

:::check[$d = 1$이고 $X$가 상수이면 $g$는 무엇인가?]
$X = a$이면 $\sigma(X) = \{\emptyset, \Omega\}$이고 $P_X(\{a\}) = 1$입니다. 그러므로 $g(a) = \mathbb{E}(Z)$이고, 다른 점에서는 무엇이든 (ii)의 조건을 만족합니다.
:::

:::check[(5)에서 $\varphi$를 일차식으로 한정하면 가장 좋은 예측은 언제 $g$와 같은가?]
$g$가 $P_{\vec{X}}$-거의 어디서나 그 일차식과 같을 때뿐입니다. 부호를 잃어버린 예에서 $g$의 값은 $0, 1, 4$에서 $0, 0, 2$이므로 한 직선 위에 있지 않습니다. 일차식 가운데 가장 좋은 것도 $g(T)$보다 오차가 큽니다.
:::
