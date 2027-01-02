---
title: 역방향 마팅게일의 수렴
title_en: Convergence of Backward Martingales
aliases: ["레비의 하향 정리", "줄어드는 σ-대수에 대한 조건부 기댓값의 수렴", "역방향 하방 마팅게일", "reverse martingale convergence theorem", "Lévy's downward theorem"]
kind: theorem
field: probability
msc: ["60G42", "60F15"]
level: grad
summary: "줄어드는 σ-대수의 열에 대한 조건부 기댓값의 판의 열이 거의 확실히, 그리고 L¹ 수렴하고, 극한이 공통부분의 σ-대수에 대한 판임을 증명한다. 시각을 뒤집은 유한한 열에 상향 교차 부등식을 쓰며, 기댓값이 아래로 유계인 역방향 하방 마팅게일까지 다룬다."
requires: [filtration-and-martingale, almost-sure-martingale-convergence, upcrossing-inequality, uniform-integrability, conditional-expectation-given-a-sigma-algebra, independence-of-sigma-algebras, probability-space, l1-seminorm, rationals-are-countable, operations-on-measurable-functions, monotone-convergence-theorem-for-integrals, fatou-lemma-for-integrals, markov-inequality-and-null-integral]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "4장 8.1절 Definition 8.1, Remark 8.2 (p.118), Theorem 8.3 (p.118–119), Remark 8.4 (p.119), Corollary 8.5 (p.119–120)"
    checked: original
    note: "출처는 음의 정수를 시각으로 쓰고 L¹ 반노름이 유계인 역방향 상방 마팅게일로 적는다. 이 항목은 자연수를 시각으로 쓰고 부호를 바꾸어 기댓값이 아래로 유계인 역방향 하방 마팅게일로 적는다. 상향 교차 부등식을 쓰는 길은 출처와 같다. 판의 열의 수렴은 Corollary 8.5 에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---
:::statement
확률공간과 기댓값은 [[probability-space|확률공간과 확률변수]]의 것이고, 부분 σ-대수는 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이며, $\mathcal{G}$-판은 [[conditional-expectation-given-a-sigma-algebra|σ-대수에 대한 조건부 기댓값]]의 것이다. L¹ 수렴은 [[l1-seminorm|L¹ 반노름과 L¹ 수렴]]의 것이고, 고르게 적분가능하다는 말은 [[uniform-integrability|고르게 적분가능한 확률변수와 비탈리의 정리]]의 것이다. 아래에서 $(\Omega, \mathcal{F}, P)$는 확률공간이고 $n$은 자연수이다. $(\mathcal{G}_n)_{n \ge 1}$은 모든 $n$에서 $\mathcal{G}_{n+1} \subseteq \mathcal{G}_n$인 $\mathcal{F}$의 부분 σ-대수의 열이고
$$
\mathcal{G}_\infty = \bigcap_{n=1}^{\infty} \mathcal{G}_n
$$
이다. $\mathcal{G}_\infty$는 $\mathcal{F}$의 부분 σ-대수이다. 확률변수열 $(S_n)_{n \ge 1}$에 대하여, $(S_n(\omega))$가 실수로 수렴하는 $\omega$에서는 그 극한, 나머지에서는 $0$을 값으로 하는 함수를 $S_\infty$로 쓴다.

**역방향 하방 마팅게일.** 적분가능한 확률변수의 열 $(S_n)_{n \ge 1}$이 모든 $n$에서 $S_n$은 $\mathcal{G}_n$-가측이고, 모든 $A \in \mathcal{G}_{n+1}$에서 $\mathbb{E}(S_{n+1}; A) \le \mathbb{E}(S_n; A)$를 만족하면 $(\mathcal{G}_n)$에 대한 **역방향 하방 마팅게일**(backward submartingale)이라 한다. 부등호를 등호로 바꾼 것을 만족하면 **역방향 마팅게일**(backward martingale)이라 한다.

다음이 성립한다.

1. (판의 열의 수렴) $X$가 적분가능한 확률변수이고, 모든 $n$에서 $Y_n$이 $X$의 $\mathcal{G}_n$-판인 확률변수열 $(Y_n)_{n \ge 1}$이 주어졌다고 하자. $(Y_n)$은 역방향 마팅게일이고, $Y_\infty$로 거의 확실히, 그리고 L¹ 수렴한다. $Y_\infty$는 $X$의 $\mathcal{G}_\infty$-판이다. 특히 $X$의 $\mathcal{G}_\infty$-판이 있다.
2. (역방향 하방 마팅게일의 수렴) $(S_n)$이 역방향 하방 마팅게일이고 실수 $C$가 있어 모든 $n$에서 $\mathbb{E}(S_n) \ge -C$라 하자. 그러면 $(S_n)$은 고르게 적분가능하고 $S_\infty$로 거의 확실히, 그리고 L¹ 수렴한다. $S_\infty$는 $\mathcal{G}_\infty$-가측이고, 모든 $n$과 모든 $A \in \mathcal{G}_\infty$에서 $\mathbb{E}(S_\infty; A) \le \mathbb{E}(S_n; A)$이다.
3. (공통부분이 자명할 때) (1)에서 $\mathcal{G}_\infty$의 모든 원소의 확률이 $0$이거나 $1$이면, $(Y_n)$은 값이 $\mathbb{E}(X)$인 상수함수로 거의 확실히, 그리고 L¹ 수렴한다.
:::

:::english
Let $(\Omega, \mathcal{F}, P)$ be a probability space and $(\mathcal{G}_n)_{n \ge 1}$ sub-σ-algebras of $\mathcal{F}$ with $\mathcal{G}_{n+1} \subseteq \mathcal{G}_n$; let $\mathcal{G}_\infty$ be their intersection. For $(S_n)_{n \ge 1}$ let $S_\infty$ be the limit where it exists in the reals and $0$ elsewhere. Integrable random variables $(S_n)$ form a **backward submartingale** if each $S_n$ is $\mathcal{G}_n$-measurable and $\mathbb{E}(S_{n+1}; A) \le \mathbb{E}(S_n; A)$ for all $A \in \mathcal{G}_{n+1}$; with equality, a **backward martingale**.

1. Let $X$ be integrable and let $(Y_n)_{n \ge 1}$ be given such that each $Y_n$ is a $\mathcal{G}_n$-version of $X$. Then $(Y_n)$ is a backward martingale, $Y_n \to Y_\infty$ almost surely and in L¹, and $Y_\infty$ is a $\mathcal{G}_\infty$-version of $X$; in particular such a version exists.
2. Let $(S_n)$ be a backward submartingale with $\mathbb{E}(S_n) \ge -C$ for all $n$ and some real $C$. Then $(S_n)$ is uniformly integrable and converges to $S_\infty$ almost surely and in L¹; $S_\infty$ is $\mathcal{G}_\infty$-measurable and $\mathbb{E}(S_\infty; A) \le \mathbb{E}(S_n; A)$ for all $n$ and $A \in \mathcal{G}_\infty$.
3. If in (1) every element of $\mathcal{G}_\infty$ has probability $0$ or $1$, then $(Y_n)$ converges to the constant $\mathbb{E}(X)$ almost surely and in L¹.
:::

## 직관

이번에는 정보가 줄어듭니다. 처음에는 자세한 지도를 보다가 점점 흐린 지도로 바꾸어 간다고 합시다. 어림은 점점 굵은 평균이 되고, 마지막에는 어떤 흐린 지도에도 남아 있는 것만으로 한 어림이 됩니다. (1)은 그 값으로 실제로 수렴한다는 정리입니다.

[[levy-upward-theorem|레비의 상향 정리]]와 짝을 이루지만, 더 쉬운 점이 하나 있습니다. 열의 첫 항이 가장 자세한 어림이므로 나머지 항은 모두 그것을 뭉갠 것입니다. 그래서 마팅게일에서는 크기가 유계라는 가정을 따로 둘 필요가 없습니다.

시각을 뒤집으면 유한한 구간마다 보통의 마팅게일이 됩니다. 뒤집은 마팅게일의 끝은 늘 $Y_1$이고, 상향 교차의 횟수의 기댓값은 끝의 값만으로 막힙니다. 그 상계가 구간의 길이와 상관없기 때문에 길이를 한없이 늘여도 됩니다.

흐린 지도에 아무것도 남지 않으면 어림은 $\mathbb{E}(X)$라는 수 하나로 갑니다. 이것이 (3)입니다.

## 증명

:::idea
(2)를 먼저 보이고 (1)과 (3)을 얻는다. 거의 확실한 수렴은 시각을 뒤집은 유한한 열에 상향 교차의 부등식을 써서 얻는다. 고르게 적분가능하다는 것은 기댓값이 줄어들면서 수렴한다는 것과 정의의 부등식에서 얻고, 비탈리의 정리로 L¹ 수렴을 얻는다.
:::

:::hint
$S_N, S_{N-1}, \dots, S_1$은 $\mathcal{G}_N \subseteq \mathcal{G}_{N-1} \subseteq \dots \subseteq \mathcal{G}_1$에 대한 하방 마팅게일이다. 이 열이 $[a, b]$를 올라가는 것은 본래의 열이 내려가는 것이다. $(-S_n)$의 상향 교차로 바꾸어 세어 보라.
:::

:::hint
고르게 적분가능함을 보이려면 $|S_n|$의 적분을 $\{S_n > K\}$와 $\{S_n < -K\}$로 나누고, 뒤의 적분을 $\mathbb{E}(S_n)$에서 나머지를 뺀 것으로 적으라.
:::

:::proof
정의를 되풀이하여 쓰면, $m \le n$이고 $A \in \mathcal{G}_n$일 때 역방향 하방 마팅게일에서 $\mathbb{E}(S_n; A) \le \mathbb{E}(S_m; A)$이다.

**(2)** (거의 확실한 수렴) 자연수 $N$을 고정하자. $0 \le i \le N - 1$이면 $R_i = S_{N-i}$, $\mathcal{F}_i = \mathcal{G}_{N-i}$로, $i \ge N$이면 $R_i = S_1$, $\mathcal{F}_i = \mathcal{G}_1$로 두면 $(\mathcal{F}_i)_{i \ge 0}$은 여과이고 $(R_i)$는 그에 대한 하방 마팅게일이다. $a < b$인 유리수 $a$, $b$에 대하여 $R_0(\omega), \dots, R_{N-1}(\omega)$의 $[a, b]$ 상향 교차의 횟수를 $U(\omega)$라 하면, [[almost-sure-martingale-convergence|마팅게일의 거의 확실한 수렴]]의 (1)에 의해
$$
(b - a)\,\mathbb{E}(U) \le \mathbb{E}\bigl((S_1 - a)^+\bigr)
$$
이다.

한편 $-S_1(\omega), \dots, -S_N(\omega)$의 $[-b, -a]$ 상향 교차의 횟수를 $U_N'(\omega)$라 하자. 이것이 $k \ge 1$ 이상이면 [[upcrossing-inequality|상향 교차 부등식]]의 (1)에 의해 $1$ 이상 $N$ 이하인 $s_1 < t_1 < \dots < s_k < t_k$가 있어 모든 $j$에서 $S_{s_j}(\omega) \ge b$, $S_{t_j}(\omega) \le a$이다. $N - t_k < N - s_k < \dots < N - t_1 < N - s_1$이고 $R_{N-t_j}(\omega) \le a$, $R_{N-s_j}(\omega) \ge b$이므로 같은 (1)에 의해 $U(\omega) \ge k$이다. 따라서 $U_N' \le U$이고
$$
\mathbb{E}(U_N') \le \frac{\mathbb{E}((S_1 - a)^+)}{b - a}
$$
이다. 오른쪽은 $N$과 상관없는 실수이다. $(U_N')$은 $N$과 함께 줄지 않으므로 [[monotone-convergence-theorem-for-integrals|적분의 단조 수렴 정리]]의 (1)과 [[markov-inequality-and-null-integral|마르코프 부등식과 적분이 0 인 함수]]의 (2)에 의해 거의 확실히 $\{U_N'(\omega) : N \ge 1\}$은 위로 유계이다. [[rationals-are-countable|유리수 전체는 가산 무한 집합이다]]의 (6)에 의해 거의 확실히 이것이 모든 유리수 $a < b$에서 성립하고, 그때 $-b < -a$는 모든 유리수의 쌍을 훑는다. 상향 교차 부등식의 (3)에 의해 거의 확실히 $(-S_n(\omega))$는, 따라서 $(S_n(\omega))$도, 실수로 수렴하거나 $\infty$나 $-\infty$로 발산한다.

[[filtration-and-martingale|여과와 마팅게일]]의 (2)를 위의 $(R_i)$에 쓰면 $\mathbb{E}(S_n^+) \le \mathbb{E}(S_1^+)$이므로
$$
\begin{aligned}
\mathbb{E}(|S_n|) &= 2\,\mathbb{E}(S_n^+) - \mathbb{E}(S_n) \\
&\le 2\,\mathbb{E}(S_1^+) + C
\end{aligned}
$$
이다. 오른쪽을 $C'$이라 하자. [[fatou-lemma-for-integrals|적분의 파투 보조정리]]의 (1)에 의해 $\mathbb{E}(\liminf_{n \to \infty} |S_n|) \le C'$이므로 거의 확실히 $\infty$나 $-\infty$로 발산하지 않는다. 따라서 $(S_n)$은 $S_\infty$로 거의 확실히 수렴한다.

(가측성) $m$을 고정하자. $(S_n(\omega))$가 수렴하는지와 그 극한은 $n \ge m$인 항만으로 정해지고, 이 항들은 모두 $\mathcal{G}_m$-가측이다. [[operations-on-measurable-functions|가측함수의 연산과 극한]]의 (4)에 의해 $S_\infty$는 $\mathcal{G}_m$-가측이다. $m$이 임의이므로 $S_\infty$는 $\mathcal{G}_\infty$-가측이다.

(L¹ 수렴) $(\mathbb{E}(S_n))$은 줄어들고 아래로 유계이므로 수렴한다. $\varepsilon > 0$에 대하여 $n \ge m$이면 $\mathbb{E}(S_m) - \mathbb{E}(S_n) \le \varepsilon$인 $m$을 잡자. $n \ge m$이고 $K > 0$이면 $\{S_n > K\}$와 $\{S_n \ge -K\}$는 $\mathcal{G}_n$의 원소이므로
$$
\begin{aligned}
&\mathbb{E}(|S_n|; |S_n| > K) \\
&\quad = \mathbb{E}(S_n; S_n > K) \\
&\qquad + \mathbb{E}(S_n; S_n \ge -K) \\
&\qquad - \mathbb{E}(S_n) \\
&\quad \le \mathbb{E}(S_m; S_n > K) \\
&\qquad + \mathbb{E}(S_m; S_n \ge -K) \\
&\qquad - \mathbb{E}(S_m) + \varepsilon \\
&\quad = \mathbb{E}(S_m; S_n > K) \\
&\qquad - \mathbb{E}(S_m; S_n < -K) + \varepsilon \\
&\quad \le \mathbb{E}(|S_m|; |S_n| > K) + \varepsilon
\end{aligned}
$$
이다. 마르코프 부등식에 의해 $P(|S_n| > K) \le C'/K$이므로, $\{S_m\}$에 고르게 적분가능한 확률변수와 비탈리의 정리의 (1)을 쓰면 $K$를 크게 잡아 모든 $n \ge m$에서 마지막 식을 $2\varepsilon$ 이하로 할 수 있다. 유한 개의 $S_1, \dots, S_m$은 같은 항목의 (2)로 처리하여 $K$를 더 크게 잡으면 된다. 따라서 $(S_n)$은 고르게 적분가능하고, 같은 항목의 (4)에 의해 $S_\infty$로 L¹ 수렴한다. $A \in \mathcal{G}_\infty$이고 $n \le r$이면 $\mathbb{E}(S_r; A) \le \mathbb{E}(S_n; A)$이고, $r$을 크게 하면 L¹ 반노름과 L¹ 수렴의 (4)에 의해 마지막 부등식을 얻는다.

**(1)** $A \in \mathcal{G}_{n+1}$이면 $A \in \mathcal{G}_n$이기도 하므로 $\mathbb{E}(Y_{n+1}; A) = \mathbb{E}(X; A) = \mathbb{E}(Y_n; A)$이다. 그러므로 $(Y_n)$은 역방향 마팅게일이고, 모든 $n$에서 $\mathbb{E}(Y_n) = \mathbb{E}(X)$이므로 (2)의 가정을 만족한다. (2)에 의해 $(Y_n)$은 $Y_\infty$로 거의 확실히, 그리고 L¹ 수렴하고 $Y_\infty$는 $\mathcal{G}_\infty$-가측이며 적분가능하다. $A \in \mathcal{G}_\infty$이면 모든 $n$에서 $\mathbb{E}(Y_n; A) = \mathbb{E}(X; A)$이고, $n$을 크게 하면 $\mathbb{E}(Y_\infty; A) = \mathbb{E}(X; A)$이다.

**(3)** $c = \mathbb{E}(X)$라 하자. $A \in \mathcal{G}_\infty$이면 $P(A) = 0$일 때 $\mathbb{E}(X; A) = 0 = c\,P(A)$이고, $P(A) = 1$일 때 $\mathbb{E}(X; A) = c = c\,P(A)$이다. 그러므로 값이 $c$인 상수함수는 $X$의 $\mathcal{G}_\infty$-판이고, σ-대수에 대한 조건부 기댓값의 (1)에 의해 거의 확실히 $Y_\infty = c$이다.
:::

## 예시와 반례

:::example[앞의 점들을 한 덩어리로 묶기]
$\Omega = \mathbb{N}$, $P(\{j\}) = 2^{-j}$라 하고, $\{1, \dots, n\}$을 포함하거나 그것과 만나지 않는 집합 전체를 $\mathcal{G}_n$이라 합시다. $n$이 커지면 구별할 수 없는 점이 늘어나므로 $\mathcal{G}_{n+1} \subseteq \mathcal{G}_n$입니다. $X$의 $\mathcal{G}_n$-판은 $j > n$에서 $X(j)$이고 $j \le n$에서
$$
Y_n(j) = \frac{\sum_{i=1}^{n} X(i)\,2^{-i}}{1 - 2^{-n}}
$$
입니다. 점 $j$를 고정하고 $n$을 크게 하면 $\mathbb{E}(X)$로 수렴합니다. $\mathcal{G}_\infty = \{\emptyset, \Omega\}$이므로 (3)과 맞습니다.
:::

:::counterexample[기댓값이 아래로 유계가 아닌 역방향 하방 마팅게일]
모든 $\mathcal{G}_n$이 $\{\emptyset, \Omega\}$이고 $S_n$이 값이 $-n$인 상수함수라 합시다. $-(n + 1) \le -n$이므로 역방향 하방 마팅게일이지만 $-\infty$로 발산합니다. (2)에서 기댓값이 아래로 유계라는 가정을 뺄 수 없습니다.
:::

:::counterexample[시각을 뒤집지 않으면 깨지는 결론]
커지는 여과에 대한 마팅게일은 기댓값이 모두 같아도 L¹ 수렴하지 않을 수 있습니다. $\Omega = \mathbb{N}$, $P(\{j\}) = 2^{-j}$에서 $j > n$이면 $2^n$, $j \le n$이면 $0$인 $M_n$이 그렇습니다. 여과가 커질 때에는 가장 자세한 어림이 되는 첫 항이 없습니다.
:::

## 확인 질문

:::check[(1)에서 $\mathbb{E}(|Y_n|)$이 유계라는 가정을 적지 않은 까닭은?]
모든 $Y_n$이 한 확률변수 $X$의 판이므로 $\mathbb{E}(|Y_n|) \le \mathbb{E}(|X|)$입니다. 역방향 마팅게일이면 처음부터 $X = Y_1$로 둘 수 있습니다.
:::

:::check[증명에서 $S_\infty$가 $\mathcal{G}_\infty$-가측인 까닭은?]
수열의 앞쪽 유한 개의 항은 극한에 영향을 주지 않습니다. 그래서 극한은 아무리 뒤의 항에서 시작해도 정해지고, 모든 $\mathcal{G}_m$에 대해 가측입니다.
:::
