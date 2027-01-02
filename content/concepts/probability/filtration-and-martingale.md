---
title: 여과와 마팅게일
title_en: "Filtrations and Martingales"
aliases: ["σ-대수의 여과", "확률공간 위의 마팅게일", "하방 마팅게일과 볼록함수", "filtration of sigma-algebras", "martingale on a probability space", "submartingale", "supermartingale"]
kind: definition
field: probability
msc: ["60G42", "60A10"]
level: grad
summary: "커지는 부분 σ-대수의 열을 여과라 하고, 그 여과에 대한 마팅게일과 하방 마팅게일, 상방 마팅게일을 사건 위의 적분의 등식과 부등식으로 정한다. 시각을 건너뛴 등식, 볼록함수를 씌운 열, 제곱적분가능할 때 증분의 직교를 증명하고, 독립인 항의 합과 곱, 조건부 기댓값의 판의 열이 마팅게일임을 보인다."
requires: [probability-space, independence-of-sigma-algebras, conditional-expectation-given-a-sigma-algebra, conditional-jensen-inequality, lp-seminorm-on-a-probability-space, expectation-of-independent-products, convex-function, slope-inequalities-for-convex-functions, derivative-and-monotonicity, measurable-function, operations-on-measurable-functions, linearity-of-the-measure-integral, integrable-function-for-a-measure, markov-inequality-and-null-integral, monotone-convergence-theorem-for-integrals, termwise-integration-of-series-for-a-measure, finite-sum-of-reals, finite-product-of-reals, countably-infinite-set]
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "4장 1절 여과와 Remark 1.1, Definition 1.3 (p.95), Example 1.4 (pp.95–96), Example 1.5, Proposition 1.7 (p.96); 2절 Definition 2.1, Remark 2.2, Example 2.3, Proposition 2.4, Corollary 2.5 (p.101)"
    checked: original
    note: "출처는 여과를 쓰는 마팅게일을 조건부 기댓값의 등식 E[X_n|F_m] = X_m(m ≤ n)으로 정한다. 이 항목은 F_n 의 사건 위의 적분의 등식으로 정하고 (1)에서 두 꼴을 잇는다. 볼록함수 정리(Proposition 2.4)는 마팅게일에 대한 것이고, 이 항목의 (2)는 하방 마팅게일과 단조증가인 볼록함수도 함께 다룬다."
  - ref: mathlib4-measure-theoretic-probability
    loc: "Probability/Martingale/Basic.lean:49, 102, 148, 240, 326, 421"
    checked: original
    note: "라이브러리의 정의(49행)는 조건부 기댓값의 등식이고, 적분의 등식에서 마팅게일을 얻는 정리(421행)와 적분의 부등식에서 하방 마팅게일을 얻는 정리(240, 326행)가 따로 있다. 이 항목은 적분의 등식을 정의로 삼는다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "2.3절 Definition 2.3.5, (2.4) (p.28), 2.4절 Example 2.4.7 (p.33), 2.5절 Exercises 2.4–2.5 (p.34); 6.7절 Definition 6.7.1 (p.93)"
    checked: original
    note: "출처는 조건부 기댓값의 등식으로 정의하고, 한 걸음의 등식 (2.4)에서 여러 걸음의 등식을 탑 성질로 얻는다(p.28). 예시 '두 배씩 커지다가 0이 되는 마팅게일'은 출처 Example 2.4.7(p.33)의 X 와 같은 꼴의 열이다. 출처는 동전을 거듭 던지는 확률공간에서 적는다. Exercise 2.4 는 (4)의 (iv)와 같은 사실이고, 첫째 확인 질문처럼 여과를 바꾸는 물음은 Exercise 2.5 의 (b)에 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---
:::statement
확률공간, 사건, 확률변수, 기댓값 $\mathbb{E}(X; A)$, 거의 확실히는 [[probability-space|확률공간과 확률변수]]의 것이고, 부분 σ-대수, $\sigma(X)$, $\sigma(X_1, \dots, X_n)$과 독립은 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이다. $\mathcal{G}$-판은 [[conditional-expectation-given-a-sigma-algebra|σ-대수에 대한 조건부 기댓값]]의 것이고, $\mathcal{L}^p(P)$는 [[lp-seminorm-on-a-probability-space|확률공간 위의 Lᵖ 반노름]]의 것이며, 볼록은 [[convex-function|볼록함수]]의, 단조증가는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이다. 합 $\sum_{k=1}^{n}$과 곱 $X_1 \cdots X_n$은 [[finite-sum-of-reals|실수의 유한 합]]과 [[finite-product-of-reals|실수의 유한 곱]]을 점마다 쓴 것이다. 아래에서 $(\Omega, \mathcal{F}, P)$는 확률공간이고 $k$, $m$, $n$은 $0$ 이상인 정수이다. 번호가 $0$이나 $1$부터 시작하는 확률변수의 열을 모두 확률변수열이라 한다. 실수 $z$에 대하여 $z^+ = \max\{z, 0\}$이다.

**여과.** $\mathcal{F}$의 부분 σ-대수의 열 $(\mathcal{F}_n)_{n \ge 0}$이 모든 $n$에서 $\mathcal{F}_n \subseteq \mathcal{F}_{n+1}$을 만족하면 $\mathcal{F}$의 **여과**(filtration)라 한다. 확률변수열 $(X_n)_{n \ge 0}$의 모든 $X_n$이 $\mathcal{F}_n$-가측이면 이 열을 $(\mathcal{F}_n)$에 **적응된**(adapted) 열이라 한다.

**마팅게일.** $(\mathcal{F}_n)$이 여과이고 $(M_n)_{n \ge 0}$이 확률변수열이라 하자. 다음 셋을 만족하면 $(M_n)$을 $(\mathcal{F}_n)$에 대한 **마팅게일**(martingale)이라 한다.

- (M1) 모든 $M_n$은 적분가능하다.
- (M2) $(M_n)$은 $(\mathcal{F}_n)$에 적응된 열이다.
- (M3) 모든 $n$과 모든 $A \in \mathcal{F}_n$에서 $\mathbb{E}(M_{n+1}; A) = \mathbb{E}(M_n; A)$이다.

(M3)의 등호를 $\ge$로 바꾼 셋을 만족하면 **하방 마팅게일**(submartingale), $\le$로 바꾼 셋을 만족하면 **상방 마팅게일**(supermartingale)이라 한다. 여과가 문맥에서 정해져 있으면 "$(\mathcal{F}_n)$에 대한"을 줄인다.

다음이 성립한다. 아래에서 $(\mathcal{F}_n)$은 여과이다.

1. (정의를 읽는 여러 방법) $(M_n)$이 적분가능한 확률변수로 된 적응된 열이라 하자.
   - (i) $(M_n)$이 마팅게일인 것은 정확히 모든 $n$에서 $M_n$이 $M_{n+1}$의 $\mathcal{F}_n$-판일 때이다. 이때 $m \le n$이면 $M_m$은 $M_n$의 $\mathcal{F}_m$-판이고, $\mathbb{E}(M_n) = \mathbb{E}(M_0)$이다.
   - (ii) $(M_n)$이 하방 마팅게일이면, $m \le n$이고 $A \in \mathcal{F}_m$일 때 $\mathbb{E}(M_m; A) \le \mathbb{E}(M_n; A)$이고, 특히 $\mathbb{E}(M_m) \le \mathbb{E}(M_n)$이다. 이때 $Y$가 $M_n$의 $\mathcal{F}_m$-판이면 거의 확실히 $M_m \le Y$이다.
   - (iii) $(M_n)$이 상방 마팅게일인 것은 정확히 $(-M_n)$이 하방 마팅게일일 때이고, 마팅게일인 것은 정확히 하방 마팅게일이면서 상방 마팅게일일 때이다.
   - (iv) $(M_n)$이 하방 마팅게일이고 모든 $n$에서 $\mathbb{E}(M_n) = \mathbb{E}(M_0)$이면 $(M_n)$은 마팅게일이다.
   - (v) $(M_n)$과 $(M_n')$이 마팅게일이고 $c$가 실수이면 $(cM_n + M_n')$도 마팅게일이다. 둘이 하방 마팅게일이고 $c \ge 0$이면 $(cM_n + M_n')$도 하방 마팅게일이다.
2. (볼록함수) $f : \mathbb{R} \to \mathbb{R}$가 볼록함수이고 모든 $f(M_n)$이 적분가능하다고 하자. $(M_n)$이 마팅게일이거나, $(M_n)$이 하방 마팅게일이고 $f$가 단조증가이면 $(f(M_n))$은 하방 마팅게일이다. 특히 다음이 성립한다.
   - (i) $(M_n)$이 마팅게일이면 $(|M_n|)$은 하방 마팅게일이다. $p \ge 1$이고 모든 $M_n$이 $\mathcal{L}^p(P)$에 들면 $(|M_n|^p)$도 그렇다.
   - (ii) $(M_n)$이 하방 마팅게일이고 $a$가 실수이면 $((M_n - a)^+)$은 하방 마팅게일이다.
3. (증분의 직교) $(M_n)$이 마팅게일이고 모든 $M_n$이 $\mathcal{L}^2(P)$에 든다고 하자. $m \le n$이고 $A \in \mathcal{F}_m$이며 $Z \in \mathcal{L}^2(P)$가 $\mathcal{F}_m$-가측이면 $\mathbb{E}(Z(M_n - M_m)) = 0$이고
   $$
   \begin{aligned}
   &\mathbb{E}\bigl((M_n - M_m)^2; A\bigr) \\
   &\quad = \mathbb{E}(M_n^2; A) - \mathbb{E}(M_m^2; A)
   \end{aligned}
   $$
   이다. 따라서
   $$
   \begin{aligned}
   &\mathbb{E}(M_n^2) = \mathbb{E}(M_0^2) \\
   &\quad + \sum_{k=1}^{n} \mathbb{E}\bigl((M_k - M_{k-1})^2\bigr)
   \end{aligned}
   $$
   이다.
4. (마팅게일을 만드는 법) $M_0$이 적분가능한 $\mathcal{F}_0$-가측 확률변수이고, $(X_n)_{n \ge 1}$이 적분가능한 확률변수의 열로서 모든 $n \ge 1$에서 $X_n$은 $\mathcal{F}_n$-가측이고 $\sigma(X_n)$과 $\mathcal{F}_{n-1}$은 독립이라 하자.
   - (i) (합) $S_n = M_0 + \sum_{k=1}^{n} X_k$라 하자. 모든 $\mathbb{E}(X_k)$가 $0$이면 $(S_n)$은 마팅게일이고, 모든 $\mathbb{E}(X_k)$가 $0$ 이상이면 하방 마팅게일이다.
   - (ii) (곱) 모든 $\mathbb{E}(X_k)$가 $1$이면 $0$번째 항이 $M_0$이고 $n \ge 1$번째 항이 $M_0X_1 \cdots X_n$인 열은 마팅게일이다.
   - (iii) (독립인 열) $(X_n)_{n \ge 1}$이 독립인 확률변수열이면, $\mathcal{F}_0 = \{\emptyset, \Omega\}$, $\mathcal{F}_n = \sigma(X_1, \dots, X_n)$으로 정한 여과와 상수함수 $M_0$은 위의 가정을 만족한다.
   - (iv) (어림의 열) $X$가 적분가능하고 모든 $n$에서 $Y_n$이 $X$의 $\mathcal{F}_n$-판인 확률변수열 $(Y_n)$이 주어지면, $(Y_n)$은 마팅게일이다.
5. (가산 상태의 열이 정하는 여과) $S$가 공집합이 아닌 [[countably-infinite-set|가산집합]]이고, $n \ge 0$마다 함수 $X_n : \Omega \to S$가 주어져 모든 $s \in S$에서 $\{X_n = s\} \in \mathcal{F}$라 하자. $U \subseteq S^{n+1}$인 $\{(X_0, \dots, X_n) \in U\}$ 꼴의 집합 전체를 $\mathcal{F}_n$이라 하면 $(\mathcal{F}_n)$은 여과이다.
   - (i) 함수 $Z : \Omega \to \mathbb{R}$가 $\mathcal{F}_n$-가측인 것은 정확히 $Z = g(X_0, \dots, X_n)$인 함수 $g : S^{n+1} \to \mathbb{R}$가 있을 때이다.
   - (ii) (M1)과 (M2)를 만족하는 $(M_n)$이 마팅게일인 것은 정확히, 모든 $n$과 모든 $u \in S^{n+1}$에서 $A = \{(X_0, \dots, X_n) = u\}$로 두면 $\mathbb{E}(M_{n+1}; A) = \mathbb{E}(M_n; A)$일 때이다. 등호를 $\ge$나 $\le$로 바꾸면 하방 마팅게일, 상방 마팅게일의 판정이 된다.
:::

:::english
Let $(\Omega, \mathcal{F}, P)$ be a probability space; $k, m, n$ denote nonnegative integers and $z^+ = \max\{z, 0\}$.

**Filtration.** A sequence $(\mathcal{F}_n)_{n \ge 0}$ of sub-σ-algebras of $\mathcal{F}$ with $\mathcal{F}_n \subseteq \mathcal{F}_{n+1}$ for all $n$ is a **filtration** of $\mathcal{F}$. A sequence $(X_n)_{n \ge 0}$ of random variables is **adapted** to it if each $X_n$ is $\mathcal{F}_n$-measurable.

**Martingale.** A sequence $(M_n)_{n \ge 0}$ of random variables is a **martingale** with respect to $(\mathcal{F}_n)$ if (M1) every $M_n$ is integrable, (M2) $(M_n)$ is adapted, and (M3) $\mathbb{E}(M_{n+1}; A) = \mathbb{E}(M_n; A)$ for all $n$ and all $A \in \mathcal{F}_n$. With $\ge$ in place of the equality in (M3) it is a **submartingale**, with $\le$ a **supermartingale**.

1. Let $(M_n)$ be an adapted sequence of integrable random variables. (i) It is a martingale exactly when $M_n$ is an $\mathcal{F}_n$-version of $M_{n+1}$ for every $n$. Then $M_m$ is an $\mathcal{F}_m$-version of $M_n$ for $m \le n$, and $\mathbb{E}(M_n) = \mathbb{E}(M_0)$. (ii) For a submartingale, $\mathbb{E}(M_m; A) \le \mathbb{E}(M_n; A)$ whenever $m \le n$ and $A \in \mathcal{F}_m$, in particular $\mathbb{E}(M_m) \le \mathbb{E}(M_n)$; and if $Y$ is an $\mathcal{F}_m$-version of $M_n$, then $M_m \le Y$ almost surely. (iii) $(M_n)$ is a supermartingale exactly when $(-M_n)$ is a submartingale, and a martingale exactly when it is both a submartingale and a supermartingale. (iv) A submartingale with $\mathbb{E}(M_n) = \mathbb{E}(M_0)$ for all $n$ is a martingale. (v) If $(M_n)$ and $(M_n')$ are martingales and $c$ is real, then $(cM_n + M_n')$ is a martingale; the same holds for submartingales when $c \ge 0$.
2. Let $f : \mathbb{R} \to \mathbb{R}$ be convex with every $f(M_n)$ integrable. If $(M_n)$ is a martingale, or if $(M_n)$ is a submartingale and $f$ is increasing, then $(f(M_n))$ is a submartingale. In particular: (i) if $(M_n)$ is a martingale, then $(|M_n|)$ is a submartingale, and so is $(|M_n|^p)$ when $p \ge 1$ and every $M_n$ lies in $\mathcal{L}^p(P)$; (ii) if $(M_n)$ is a submartingale and $a$ is real, then $((M_n - a)^+)$ is a submartingale.
3. Let $(M_n)$ be a martingale with every $M_n$ in $\mathcal{L}^2(P)$. If $m \le n$, $A \in \mathcal{F}_m$ and $Z \in \mathcal{L}^2(P)$ is $\mathcal{F}_m$-measurable, then $\mathbb{E}(Z(M_n - M_m)) = 0$ and $\mathbb{E}((M_n - M_m)^2; A) = \mathbb{E}(M_n^2; A) - \mathbb{E}(M_m^2; A)$. Hence $\mathbb{E}(M_n^2) = \mathbb{E}(M_0^2) + \sum_{k=1}^{n} \mathbb{E}((M_k - M_{k-1})^2)$.
4. Let $M_0$ be an integrable $\mathcal{F}_0$-measurable random variable and $(X_n)_{n \ge 1}$ a sequence of integrable random variables such that, for every $n \ge 1$, $X_n$ is $\mathcal{F}_n$-measurable and $\sigma(X_n)$ is independent of $\mathcal{F}_{n-1}$. (i) If every $\mathbb{E}(X_k) = 0$, then $S_n = M_0 + \sum_{k=1}^{n} X_k$ is a martingale; if every $\mathbb{E}(X_k) \ge 0$, it is a submartingale. (ii) If every $\mathbb{E}(X_k) = 1$, then the sequence with terms $M_0$ and $M_0X_1 \cdots X_n$ ($n \ge 1$) is a martingale. (iii) If $(X_n)_{n \ge 1}$ is an independent sequence, then the filtration $\mathcal{F}_0 = \{\emptyset, \Omega\}$, $\mathcal{F}_n = \sigma(X_1, \dots, X_n)$ and a constant $M_0$ satisfy the assumptions above. (iv) If $X$ is integrable and a sequence $(Y_n)$ is given in which $Y_n$ is an $\mathcal{F}_n$-version of $X$ for every $n$, then $(Y_n)$ is a martingale.
5. Let $S$ be a nonempty countable set and let $X_n : \Omega \to S$ ($n \ge 0$) satisfy $\{X_n = s\} \in \mathcal{F}$ for all $s \in S$. The sets $\{(X_0, \dots, X_n) \in U\}$ with $U \subseteq S^{n+1}$ form a σ-algebra $\mathcal{F}_n$, and $(\mathcal{F}_n)$ is a filtration. (i) A function $Z : \Omega \to \mathbb{R}$ is $\mathcal{F}_n$-measurable exactly when $Z = g(X_0, \dots, X_n)$ for some $g : S^{n+1} \to \mathbb{R}$. (ii) A sequence $(M_n)$ satisfying (M1) and (M2) is a martingale exactly when $\mathbb{E}(M_{n+1}; A) = \mathbb{E}(M_n; A)$ for all $n$, all $u \in S^{n+1}$ and $A = \{(X_0, \dots, X_n) = u\}$. Replacing the equality by $\ge$ or $\le$ gives the criteria for submartingales and supermartingales.
:::

## 직관

$\mathcal{F}_n$은 시각 $n$까지 본 것으로 답할 수 있는 물음의 목록입니다. 시간이 지나면 답할 수 있는 물음이 늘어나므로 이 목록들은 커집니다. 적응된 열은 시각 $n$의 값을 그때까지 본 것만으로 계산할 수 있는 열입니다.

마팅게일은 공평한 내기를 하는 사람의 가진 돈과 같습니다. 지금까지 본 것을 가지고 어떤 경우 $A$를 골라 그 경우만 모아 보아도, 다음 판 뒤의 가진 돈의 평균은 지금의 평균과 같습니다. 하방 마팅게일은 유리한 내기, 상방 마팅게일은 불리한 내기입니다. 이름의 방향이 거꾸로 느껴지면 부등식을 보면 됩니다. 하방 마팅게일은 지금의 값이 앞날의 평균보다 아래에 있다는 뜻입니다.

정의를 "$M_n$이 $M_{n+1}$의 조건부 기댓값이다"로 적지 않고 적분의 등식으로 적었습니다. 두 말은 (1)의 (i)에 의해 같지만, 등식으로 적으면 판을 어디서 얻는지를 묻지 않아도 됩니다. 확인할 것은 두 적분이 같다는 것뿐입니다.

이산 확률에서 이미 두 가지 마팅게일을 보았습니다. [[finite-martingale|유한 시각의 마팅게일]]과 [[martingale-on-a-path-space|무한 시각의 마팅게일]]에서는 "시각 $n$까지의 좌표의 함수"라는 말로 정보를 적었고, 경로의 앞부분 $u$ 하나하나에서 평균을 견주었습니다. (5)가 그 꼴을 이 항목의 말로 옮긴 것입니다. 값이 가산 개인 열이 여과를 정할 때에는 앞부분마다 견주는 것으로 충분합니다.

## 증명

:::idea
(1)은 등식과 부등식을 한 시각씩 이어 붙인다. (2)는 볼록함수를 가산 개의 받침 직선의 상한으로 쓰고, 어느 직선이 가장 높은지에 따라 사건을 나누어 조각마다 일차식의 부등식을 쓴다. (3)은 $M_m$이 $M_n$의 판이라는 것에서 나온다.
:::

:::hint
(2)에서 받침 직선의 기울기가 $0$ 이상이면 하방 마팅게일의 부등식에 그 기울기를 곱할 수 있다. 단조증가인 볼록함수의 받침 직선은 기울기가 어떠한가?
:::

:::hint
(1)의 (iv)에서는 사건 $A$와 그 여사건에서 얻은 두 부등식을 더해 보라.
:::

:::proof
기댓값의 선형성과 단조성, 서로소인 사건으로 나누기는 [[linearity-of-the-measure-integral|적분의 선형성과 단조성]]의 것이고, 아래에서 따로 적지 않고 쓴다.

**(1)** (i) (M2)와 (M3)은 $M_n$이 $\mathcal{F}_n$-가측이고 $\mathcal{F}_n$의 모든 사건에서 $M_{n+1}$과 적분이 같다는 것이므로, $M_n$이 $M_{n+1}$의 $\mathcal{F}_n$-판이라는 말과 같다. $m \le n$이고 $A \in \mathcal{F}_m$이면 $m \le k < n$인 모든 $k$에서 $A \in \mathcal{F}_k$이므로 (M3)을 이어 $\mathbb{E}(M_n; A) = \mathbb{E}(M_m; A)$를 얻는다. $A = \Omega$, $m = 0$이면 마지막 등식이다.

(ii) 첫 부등식은 (i)처럼 부등식을 이어 얻는다. $Y$가 $M_n$의 $\mathcal{F}_m$-판이라 하고 $A = \{Y < M_m\}$으로 두자. $Y$와 $M_m$이 $\mathcal{F}_m$-가측이므로 $A \in \mathcal{F}_m$이고
$$
\begin{aligned}
&\mathbb{E}(M_m - Y; A) \\
&\quad = \mathbb{E}(M_m; A) - \mathbb{E}(M_n; A) \le 0
\end{aligned}
$$
이다. $A$에서 $M_m - Y > 0$이므로 [[markov-inequality-and-null-integral|마르코프 부등식과 적분이 0 인 함수]]의 (3)에 의해 $P(A) = 0$이다.

(iii) $\mathbb{E}(-M_n; A) = -\mathbb{E}(M_n; A)$에서 나온다.

(iv) $A \in \mathcal{F}_n$이면 $\Omega - A \in \mathcal{F}_n$이다. $D = M_{n+1} - M_n$이라 하면 $\mathbb{E}(D; A) \ge 0$, $\mathbb{E}(D; \Omega - A) \ge 0$이고 두 수의 합은 $\mathbb{E}(D) = 0$이다. 따라서 둘 다 $0$이다.

(v) 적분가능성과 가측성은 분명하고, (M3)의 두 등식이나 두 부등식에 각각 $c$와 $1$을 곱해 더하면 된다.

**(2)** [[slope-inequalities-for-convex-functions|볼록함수의 기울기 부등식과 연속]]의 (4)에 의해 $f$는 연속이므로 [[measurable-function|가측함수]]의 (4)에 의해 $f(M_n)$은 $\mathcal{F}_n$-가측이다. [[conditional-jensen-inequality|조건부 옌센 부등식과 제곱 오차가 가장 작은 어림]]의 $m_c$와 $\ell_k$를 쓰고, $s_k = m_{r_k}$로 적자. $\ell_k(x) = f(r_k) + s_k(x - r_k)$이고, 그 항목의 (1)에 의해 $f = \sup_k \ell_k$이다. $f$가 단조증가이면 $m_c$는 $0$ 이상인 수들의 하한이므로 모든 $s_k \ge 0$이다. 따라서 가정의 두 경우 모두, 모든 $k$와 모든 $B \in \mathcal{F}_n$에서
$$
\mathbb{E}(\ell_k(M_n); B) \le \mathbb{E}(\ell_k(M_{n+1}); B)
$$
이다. 마팅게일이면 등호이고, 하방 마팅게일이면 (M3)의 부등식에 $s_k \ge 0$을 곱한 것이다.

$n$과 $A \in \mathcal{F}_n$을 고정하자. 자연수 $K$에 대하여 $g_K = \max\{\ell_1(M_n), \dots, \ell_K(M_n)\}$이라 하고, $k \le K$마다 $B_k$를 $\ell_k(M_n) = g_K$이고 $i < k$인 모든 $i$에서 $\ell_i(M_n) < g_K$인 점 전체라 하자. $B_1, \dots, B_K$는 서로소인 $\mathcal{F}_n$의 원소이고 합집합은 $\Omega$이다. 그래서
$$
\begin{aligned}
&\mathbb{E}(g_K; A) \\
&\quad = \sum_{k=1}^{K} \mathbb{E}(\ell_k(M_n); A \cap B_k) \\
&\quad \le \sum_{k=1}^{K} \mathbb{E}(\ell_k(M_{n+1}); A \cap B_k) \\
&\quad \le \mathbb{E}(f(M_{n+1}); A)
\end{aligned}
$$
이다. $K$가 커지면 $g_K$는 커지면서 적분가능한 $f(M_n)$으로 수렴한다. [[monotone-convergence-theorem-for-integrals|적분의 단조 수렴 정리]]의 (1)을 $g_K - g_1$에 쓰면 $\mathbb{E}(g_K; A)$는 $\mathbb{E}(f(M_n); A)$로 수렴하므로 $\mathbb{E}(f(M_n); A) \le \mathbb{E}(f(M_{n+1}); A)$이다.

(i) $x$에서의 값이 $|x|^p$인 함수는 모든 실수 $x$, $y$와 $0 \le t \le 1$인 $t$에서 $|(1 - t)x + ty|^p \le (1 - t)|x|^p + t|y|^p$이므로 볼록이다. 이 부등식은 값이 $x$, $y$이고 확률이 $1 - t$, $t$인 확률변수에 조건부 옌센 부등식과 제곱 오차가 가장 작은 어림의 (4)를 $\mathcal{G} = \{\emptyset, \Omega\}$로 쓴 것이다. (ii) $x$에서의 값이 $(x - a)^+$인 함수는 두 볼록함수의 최댓값이므로 볼록함수의 (2)에 의해 볼록이고 단조증가이며, $0 \le (M_n - a)^+ \le |M_n| + |a|$이므로 [[integrable-function-for-a-measure|μ-적분가능한 함수와 그 적분]]의 (3)에 의해 $(M_n - a)^+$은 적분가능하다.

**(3)** (1)에 의해 $M_m$은 $M_n$의 $\mathcal{F}_m$-판이므로, 조건부 옌센 부등식과 제곱 오차가 가장 작은 어림의 (5)의 (i)에 의해 $\mathbb{E}(Z(M_n - M_m)) = 0$이다. $Z = M_m\chi_A$로 두고
$$
\begin{aligned}
M_n^2 - M_m^2 &= (M_n - M_m)^2 \\
&\quad + 2M_m(M_n - M_m)
\end{aligned}
$$
을 $A$ 위에서 적분하면 둘째 등식을 얻는다. $A = \Omega$, $m = k - 1$, $n = k$로 둔 등식을 $1 \le k \le n$에서 더하면 마지막 등식이다.

**(4)** $(S_n)$과 곱의 열은 [[operations-on-measurable-functions|가측함수의 연산과 극한]]의 (3)에 의해 적응된 열이다. $n \ge 1$이고 $A \in \mathcal{F}_{n-1}$이라 하자.

(i) $S_n$은 적분가능하다. [[expectation-of-independent-products|확률공간에서 독립과 곱의 기댓값]]의 (2)를 $X_n$과 $\chi_A$에 쓰면
$$
\begin{aligned}
&\mathbb{E}(S_n; A) - \mathbb{E}(S_{n-1}; A) \\
&\quad = \mathbb{E}(X_n\chi_A) = \mathbb{E}(X_n)\,P(A)
\end{aligned}
$$
이다.

(ii) $n$번째 항을 $T_n$이라 하자($T_0 = M_0$). $T_{n-1}$이 적분가능하면 $T_{n-1}\chi_A$는 적분가능하고 $\mathcal{F}_{n-1}$-가측이므로 같은 (2)에 의해 $T_n\chi_A = X_nT_{n-1}\chi_A$는 적분가능하고 그 기댓값은 $\mathbb{E}(X_n)\,\mathbb{E}(T_{n-1}; A) = \mathbb{E}(T_{n-1}; A)$이다. $A = \Omega$로 두고 귀납법을 쓰면 모든 $T_n$이 적분가능하다.

(iii) [[independence-of-sigma-algebras|σ-대수의 독립]]의 (6)의 (i)에 의해 $\mathcal{F}_{n-1}$은 $i \le n - 1$인 $\sigma(X_i)$들의 합집합이 생성한 σ-대수이다($n = 1$이면 $\{\emptyset, \Omega\}$). 같은 항목의 (5)를 $J_1 = \{i : i \le n - 1\}$, $J_2 = \{n\}$에 쓰면 $\mathcal{F}_{n-1}$과 $\sigma(X_n)$은 독립이다. 나머지는 분명하다.

(iv) $Y_n$은 적분가능하고 $\mathcal{F}_n$-가측이며, $A \in \mathcal{F}_n \subseteq \mathcal{F}_{n+1}$이면 $\mathbb{E}(Y_{n+1}; A) = \mathbb{E}(X; A) = \mathbb{E}(Y_n; A)$이다.

**(5)** $S^{n+1}$은 가산이고 $\{(X_0, \dots, X_n) \in U\}$는 $u \in U$인 $\{(X_0, \dots, X_n) = u\}$의 합집합이므로 $\mathcal{F}$의 원소이다. 여집합과 가산 합집합은 $U$의 여집합과 가산 합집합에 대응하므로 $\mathcal{F}_n$은 σ-대수이다. $U$를 $U \times S$로 바꾸면 $\mathcal{F}_n \subseteq \mathcal{F}_{n+1}$이다. $u \in S^{n+1}$에 대하여 $[u] = \{(X_0, \dots, X_n) = u\}$로 쓰자.

(i) $Z = g(X_0, \dots, X_n)$이면 $\{Z \le c\} = \{(X_0, \dots, X_n) \in U\}$($U = \{u : g(u) \le c\}$)이다. 거꾸로 $Z$가 $\mathcal{F}_n$-가측이고 $\omega, \omega' \in [u]$라 하자. $\{Z = Z(\omega)\}$는 $\mathcal{F}_n$의 원소이므로 $[u]$를 포함하거나 $[u]$와 만나지 않는다. $\omega$가 들어 있으므로 $Z(\omega') = Z(\omega)$이다. 그래서 $[u] \ne \emptyset$이면 $g(u)$를 $[u]$에서의 $Z$의 값으로, $[u] = \emptyset$이면 $0$으로 정하면 된다.

(ii) $[u]$는 $\mathcal{F}_n$의 원소이므로 한쪽은 분명하다. 거꾸로 $A = \{(X_0, \dots, X_n) \in U\}$이면 $A$는 $u \in U$인 $[u]$의 서로소인 가산 합집합이다. $D = M_{n+1} - M_n$은 적분가능하므로 $\mathbb{E}(D; A)$는 $\mathbb{E}(D; [u])$들의 합이다([[termwise-integration-of-series-for-a-measure|함수항 급수의 항별 적분]]의 (3)을 $D\chi_{[u]}$들에 쓴다). 모두 $0$이면 합도 $0$이고, 모두 $0$ 이상이거나 모두 $0$ 이하이면 합도 그렇다.
:::

## 예시와 반례

:::example[두 배씩 커지다가 0이 되는 마팅게일]
$\Omega = \mathbb{N}$, $P(\{j\}) = 2^{-j}$이라 하고, $\mathcal{F}_n$을 $\{1\}, \dots, \{n\}$이 생성한 σ-대수라 합시다. $\mathcal{F}_n$의 원소는 $\{n + 1, n + 2, \dots\}$를 통째로 포함하거나 그것과 만나지 않습니다. $M_n$을 $j > n$이면 $2^n$, $j \le n$이면 $0$인 함수라 하면 $(M_n)$은 마팅게일입니다. $j \le n$인 점에서는 $M_n$과 $M_{n+1}$이 모두 $0$이고, $j > n$인 점 전체에서의 적분은 둘 다 $1$이기 때문입니다.
모든 점 $j$에서 $M_n(j)$는 $n \ge j$이면 $0$입니다. 그래도 모든 $n$에서 $\mathbb{E}(M_n) = 1$입니다.
:::

:::example[정보가 전혀 없는 여과]
모든 $n$에서 $\mathcal{F}_n = \{\emptyset, \Omega\}$이면 $\mathcal{F}_n$-가측인 함수는 상수함수뿐입니다. (M3)에 $A = \Omega$를 넣으면 이웃한 두 상수가 같으므로, 이 여과에 대한 마팅게일은 같은 상수함수가 되풀이되는 열입니다.
:::

:::counterexample[기댓값이 일정하지만 마팅게일이 아닌 열]
$X$가 확률 $1/2$씩으로 $1$과 $-1$이고 모든 $n$에서 $\mathcal{F}_n = \sigma(X)$라 합시다. $M_n = (-1)^nX$의 기댓값은 모두 $0$입니다. 그러나 $A = \{X = 1\}$에서 $\mathbb{E}(M_0; A) = 1/2$이고 $\mathbb{E}(M_1; A) = -1/2$입니다. (1)의 (iv)에서 하방 마팅게일이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[하방 마팅게일에 줄어드는 볼록함수를 씌운 경우]
$M_n = n$인 상수함수의 열은 하방 마팅게일입니다. $f(x) = -x$는 볼록이지만 단조증가가 아닙니다. $f(M_n) = -n$의 기댓값은 줄어들므로 $(f(M_n))$은 하방 마팅게일이 아닙니다.
:::

## 확인 질문

:::check[$(M_n)$이 마팅게일이면 더 작은 여과에 대해서도 마팅게일인가?]
모든 $M_n$이 더 작은 σ-대수 $\mathcal{G}_n$에 대해서도 가측이면 그렇습니다. (M3)은 $\mathcal{F}_n$의 모든 사건에서 성립하므로 $\mathcal{G}_n \subseteq \mathcal{F}_n$의 사건에서도 성립합니다. 가측이 아니면 (M2)를 어깁니다.
:::

:::check[(3)에서 $M_n - M_m$과 $M_m$은 독립인가?]
아닐 수 있습니다. (3)이 말하는 것은 곱의 기댓값이 $0$이라는 것뿐입니다. 첫 예에서 $M_1 = 0$이면 $M_2 - M_1 = 0$이지만, $M_1 = 2$이면 $M_2 - M_1$은 확률 $1/2$씩으로 $2$와 $-2$입니다. $M_1$의 값에 따라 증분의 분포가 다릅니다.
:::
