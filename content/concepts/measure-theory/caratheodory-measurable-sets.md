---
title: 외측도와 카라테오도리 가측집합
title_en: "Outer Measures and Carathéodory Measurable Sets"
aliases: ["외측도", "카라테오도리 가측집합", "카라테오도리 조건", "outer measure", "Carathéodory measurable set", "Carathéodory's criterion"]
kind: theorem
field: measure-theory
msc: ["28A12"]
level: grad
summary: "모든 부분집합에서 값을 갖는 외측도를 정하고, 어떤 집합이든 둘로 갈라도 외측도가 더해지게 하는 집합을 모은다. 유한 준가법만 있으면 그 전체가 집합대수이고, 가산 준가법까지 있으면 σ-대수이며 그 위에서 외측도가 측도가 된다는 것을 증명한다."
requires: [extended-nonnegative-reals, series-in-extended-nonnegative-reals, sequence-of-sets, set-algebra-probability, sigma-algebra, measure]
proof: full
sources:
  - ref: mathlib4-measure-theoretic-probability
    loc: "MeasureTheory/OuterMeasure/Caratheodory.lean:54, :65, :133, :158, :164, :183"
    checked: original
    note: "출처의 :54 는 카라테오도리 조건의 정의, :65 는 외측도가 0 인 집합이 조건을 만족한다는 것, :133 은 서로소인 유한 개의 합, :158 은 가산 합집합, :164 는 서로소인 열에서의 합, :183 은 그 집합들의 σ-대수이다. 출처는 처음부터 가산 준가법인 외측도를 쓴다. 이 항목은 유한 준가법만으로 얻는 것을 (1)로, 가산 준가법을 쓰는 것을 (2)로 나누었다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$[0, \infty]$와 그 덧셈은 [[extended-nonnegative-reals|0 이상인 확장된 실수]], 그 원소열의 합은 [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 것이다. 집합열은 [[sequence-of-sets|집합열]], 집합대수는 [[set-algebra-probability|집합대수와 그 위의 확률]], σ-대수와 측도는 [[sigma-algebra|σ-대수와 가측공간]]과 [[measure|측도와 측도공간]]의 것이다. 아래에서 $X$는 집합이고 $\mu^* : \mathscr{P}(X) \to [0, \infty]$는 함수이다.

**외측도.** $\mu^*$에 관한 다음 조건을 생각한다. $E$, $F$는 $X$의 부분집합이고 $(E_n)$은 $X$의 집합열이다.

- (OM1) $\mu^*(\emptyset) = 0$이다.
- (OM2) $E \subseteq F$이면 $\mu^*(E) \le \mu^*(F)$이다.
- (OM3) $\mu^*\bigl(\bigcup_{n=1}^{\infty} E_n\bigr) \le \sum_{n=1}^{\infty} \mu^*(E_n)$이다.
- (OM4) $\mu^*(E \cup F) \le \mu^*(E) + \mu^*(F)$이다.

(OM1)–(OM3)이 성립하면 $\mu^*$를 $X$ 위의 **외측도**(outer measure)라 한다. 이때 둘째 항 뒤를 $\emptyset$으로 채우면 (OM4)도 성립한다. 측도와 달리 외측도는 모든 부분집합에서 값을 갖고, 서로소인 두 집합에서 더해진다고 요구하지 않는다.

**카라테오도리 가측집합.** $X$의 부분집합 $E$가 모든 $T \subseteq X$에서
$$
\mu^*(T) = \mu^*(T \cap E) + \mu^*(T - E)
$$
를 만족할 때 $E$를 $\mu^*$에 대한 **카라테오도리 가측집합**이라 한다. 그 전체의 집합을 $\mathcal{M}(\mu^*)$로 쓴다.

다음이 성립한다.

1. (유한 준가법만 있을 때) $\mu^*$가 (OM1), (OM2), (OM4)를 만족한다고 하자.
   - (i) $E \in \mathcal{M}(\mu^*)$인 것은 정확히, $\mu^*(T) < \infty$인 모든 $T \subseteq X$에서 $\mu^*(T \cap E) + \mu^*(T - E) \le \mu^*(T)$일 때이다.
   - (ii) $\mu^*(N) = 0$이면 $N \in \mathcal{M}(\mu^*)$이다.
   - (iii) $\mathcal{M}(\mu^*)$는 $X$ 위의 집합대수이다.
   - (iv) $n$이 자연수이고 $E_1, \dots, E_n$이 $\mathcal{M}(\mu^*)$의 원소로서 둘씩 서로소이면, 모든 $T \subseteq X$에서
     $$
     \begin{aligned}
     &\mu^*\Bigl( T \cap \bigcup_{i=1}^{n} E_i \Bigr) \\
     &\quad = \sum_{i=1}^{n} \mu^*(T \cap E_i)
     \end{aligned}
     $$
     이다.
   - (v) $(E_n)$이 $\mathcal{M}(\mu^*)$의 원소로 된 서로소인 집합열이면 모든 $T \subseteq X$에서 $\sum_{n=1}^{\infty} \mu^*(T \cap E_n) \le \mu^*\bigl(T \cap \bigcup_{n=1}^{\infty} E_n\bigr)$이다.
2. (외측도일 때) $\mu^*$가 외측도라 하자.
   - (i) $\mathcal{M}(\mu^*)$는 $X$ 위의 σ-대수이다.
   - (ii) $(E_n)$이 $\mathcal{M}(\mu^*)$의 원소로 된 서로소인 집합열이면 모든 $T \subseteq X$에서
     $$
     \begin{aligned}
     &\mu^*\Bigl( T \cap \bigcup_{n=1}^{\infty} E_n \Bigr) \\
     &\quad = \sum_{n=1}^{\infty} \mu^*(T \cap E_n)
     \end{aligned}
     $$
     이다. 특히 $\mu^*$를 $\mathcal{M}(\mu^*)$로 줄인 함수는 측도이다.
   - (iii) $N \in \mathcal{M}(\mu^*)$이고 $\mu^*(N) = 0$이면 $N$의 모든 부분집합은 $\mathcal{M}(\mu^*)$의 원소이고 그 측도는 $0$이다.
:::

:::english
Let $X$ be a set and $\mu^* : \mathscr{P}(X) \to [0, \infty]$ a function. Consider the conditions (OM1) $\mu^*(\emptyset) = 0$; (OM2) $\mu^*(E) \le \mu^*(F)$ if $E \subseteq F$; (OM3) $\mu^*(\bigcup_n E_n) \le \sum_n \mu^*(E_n)$ for every sequence $(E_n)$; (OM4) $\mu^*(E \cup F) \le \mu^*(E) + \mu^*(F)$. If (OM1)–(OM3) hold, $\mu^*$ is an **outer measure**, and then (OM4) holds too. A set $E \subseteq X$ is **Carathéodory measurable** if $\mu^*(T) = \mu^*(T \cap E) + \mu^*(T - E)$ for all $T \subseteq X$. Let $\mathcal{M}(\mu^*)$ be the set of all such $E$.

1. Let $\mu^*$ satisfy (OM1), (OM2), (OM4). (i) $E \in \mathcal{M}(\mu^*)$ if and only if $\mu^*(T \cap E) + \mu^*(T - E) \le \mu^*(T)$ for all $T$ with $\mu^*(T) < \infty$. (ii) If $\mu^*(N) = 0$, then $N \in \mathcal{M}(\mu^*)$. (iii) $\mathcal{M}(\mu^*)$ is an algebra of sets. (iv) If $E_1, \dots, E_n \in \mathcal{M}(\mu^*)$ are pairwise disjoint, then $\mu^*(T \cap \bigcup_{i=1}^{n} E_i) = \sum_{i=1}^{n} \mu^*(T \cap E_i)$ for all $T$. (v) If $(E_n)$ is a disjoint sequence in $\mathcal{M}(\mu^*)$, then $\sum_n \mu^*(T \cap E_n) \le \mu^*(T \cap \bigcup_n E_n)$ for all $T$.
2. Let $\mu^*$ be an outer measure. (i) $\mathcal{M}(\mu^*)$ is a σ-algebra. (ii) If $(E_n)$ is a disjoint sequence in $\mathcal{M}(\mu^*)$, then $\mu^*(T \cap \bigcup_n E_n) = \sum_n \mu^*(T \cap E_n)$ for all $T$; in particular the restriction of $\mu^*$ to $\mathcal{M}(\mu^*)$ is a measure. (iii) If $N \in \mathcal{M}(\mu^*)$ and $\mu^*(N) = 0$, then every subset of $N$ is in $\mathcal{M}(\mu^*)$ and has measure $0$.
:::

## 직관

외측도는 포장지로 재는 크기와 비슷합니다. 물건을 감싸는 데 드는 포장지의 넓이를 그 물건의 크기로 치면 모든 물건에 크기가 생깁니다. 대신 정확하지 않습니다. 가장자리가 뒤엉킨 두 조각을 따로 싸면, 합쳐서 쌀 때보다 포장지가 더 들 수 있습니다.

카라테오도리 가측집합은 칼 구실을 깔끔하게 하는 집합입니다. 무엇을 가져와 $E$의 안팎으로 갈라도 포장지가 더 들지 않습니다. 정의에서 $E$ 자신만 재지 않고 모든 $T$를 갈라 보게 한 덕분에, 칼을 여러 번 쓰는 계산이 차례로 이어집니다. 증명은 그 계산이 전부입니다.

가산 준가법은 여기서 가정입니다. 어떤 함수가 가산 준가법을 만족하는지는 그 함수를 만들 때 따로 따져야 할 일이고, 이 항목은 그것을 만족하면 무엇이 따라오는지만 말합니다.

## 증명

:::idea
정의의 등식에서 $\le$는 늘 성립하므로 $\ge$만 보면 된다. 두 집합의 합집합은 $T$를 $E$로 자르고 남은 것을 $F$로 잘라 얻는다. 유한 합의 등식에서 상한을 취하면 한쪽 부등식이 나오고, 다른 쪽은 (OM3)이 준다.
:::

:::hint
$T \cap (E \cup F) = (T \cap E) \cup \bigl((T - E) \cap F\bigr)$이다. $T$를 먼저 $E$로, $T - E$를 다시 $F$로 자르라.
:::

:::hint
(2)의 (i)에서 서로소인 $E_n$의 처음 $N$개의 합집합 $F_N$은 이미 가측이다. $\mu^*(T - F_N) \ge \mu^*(T - E)$를 쓰고 $N$에 걸친 상한을 취하라.
:::

:::proof
**(1)** (i) (OM4)에 의해 $\mu^*(T) \le \mu^*(T \cap E) + \mu^*(T - E)$는 늘 성립하고, $\mu^*(T) = \infty$이면 반대 부등식도 성립한다.

(ii) (OM2)에 의해 $\mu^*(T \cap N) = 0$이고 $\mu^*(T - N) \le \mu^*(T)$이므로 (i)의 조건이 성립한다.

(iii) $T \cap X = T$, $T - X = \emptyset$이므로 (OM1)에 의해 $X \in \mathcal{M}(\mu^*)$이다. 조건은 $E$와 $X - E$를 바꾸어도 같은 식이므로 여집합에 닫혀 있다. $E, F \in \mathcal{M}(\mu^*)$라 하자. $T$를 $E$로, $T - E$를 $F$로 자르면
$$
\begin{aligned}
\mu^*(T) &= \mu^*(T \cap E) \\
&\quad + \mu^*\bigl((T - E) \cap F\bigr) \\
&\quad + \mu^*\bigl(T - (E \cup F)\bigr)
\end{aligned}
$$
이다. 앞의 두 집합의 합집합이 $T \cap (E \cup F)$이므로 (OM4)에 의해 오른쪽은 $\mu^*(T \cap (E \cup F)) + \mu^*(T - (E \cup F))$ 이상이다. (i)에 의해 $E \cup F \in \mathcal{M}(\mu^*)$이다.

(iv) $n$에 관한 귀납법이다. $n = 1$이면 분명하다. $S = T \cap \bigcup_{i=1}^{n+1} E_i$를 $E_{n+1}$로 자르면, 서로소이므로 $S \cap E_{n+1} = T \cap E_{n+1}$이고 $S - E_{n+1} = T \cap \bigcup_{i=1}^{n} E_i$이다. 귀납 가정을 쓰면 된다.

(v) (iv)와 (OM2)에 의해 모든 자연수 $n$에서 $\sum_{i=1}^{n} \mu^*(T \cap E_i) \le \mu^*\bigl(T \cap \bigcup_{i=1}^{\infty} E_i\bigr)$이다. 왼쪽의 상한이 급수의 합이다.

**(2)** (i) (1)의 (iii)에 의해 (σ1), (σ2)가 성립한다. 먼저 $(E_n)$이 $\mathcal{M}(\mu^*)$의 원소로 된 서로소인 집합열이고 $E$가 그 합집합이라 하자. $F_N = \bigcup_{n=1}^{N} E_n$은 $\mathcal{M}(\mu^*)$의 원소이고 $T - E \subseteq T - F_N$이므로, $T \subseteq X$와 자연수 $N$에서
$$
\begin{aligned}
\mu^*(T) &= \mu^*(T \cap F_N) + \mu^*(T - F_N) \\
&\ge \sum_{n=1}^{N} \mu^*(T \cap E_n) \\
&\quad + \mu^*(T - E)
\end{aligned}
$$
이다. $N$에 걸친 상한을 취하고 (OM3)을 집합열 $(T \cap E_n)$에 쓰면
$$
\begin{aligned}
\mu^*(T) &\ge \sum_{n=1}^{\infty} \mu^*(T \cap E_n) \\
&\quad + \mu^*(T - E) \\
&\ge \mu^*(T \cap E) + \mu^*(T - E)
\end{aligned}
$$
이다. 곧 $E \in \mathcal{M}(\mu^*)$이다. 서로소가 아닌 집합열은 [[sequence-of-sets|집합열]]의 (7)에 의해 합집합이 같은 서로소인 집합열로 바꿀 수 있고, 그 항은 집합대수의 연산으로 만든 것이므로 $\mathcal{M}(\mu^*)$의 원소이다. 따라서 (σ3)이 성립한다.

(ii) $\ge$는 (1)의 (v)이고 $\le$는 (OM3)이다. $T = X$로 두면 (M2)이고 (M1)은 (OM1)이다.

(iii) (OM2)에 의해 $N$의 부분집합의 외측도는 $0$이므로 (1)의 (ii)에 의해 가측이다.
:::

## 예시와 반례

:::example[가측집합이 둘뿐인 외측도]
원소가 둘 이상인 집합 $X$에서 $\mu^*(\emptyset) = 0$, 공집합이 아닌 모든 $E$에서 $\mu^*(E) = 1$이라 합시다. (OM1)–(OM3)은 바로 확인됩니다. $E$가 $\emptyset$도 $X$도 아니면 $T = X$에서 $\mu^*(E) + \mu^*(X - E) = 2$인데 $\mu^*(X) = 1$이므로 $E$는 가측이 아닙니다. 그래서 $\mathcal{M}(\mu^*) = \{\emptyset, X\}$입니다. 외측도이기만 해서는 가측집합이 많다는 보장이 없습니다.
:::

:::counterexample[가산 준가법이 없어 σ-대수가 되지 못하는 경우]
$X = \mathbb{N}$에서 $E$가 유한집합이면 $\mu^*(E) = 0$, 무한집합이면 $\mu^*(E) = 1$이라 합시다. (OM1), (OM2), (OM4)가 성립합니다. 그러나 한 점 집합들의 합집합이 $\mathbb{N}$이고 $1 \le 0$은 거짓이므로 (OM3)은 성립하지 않습니다. $E$와 여집합이 모두 무한집합이면 $T = \mathbb{N}$에서 $1 \ne 1 + 1$이므로 가측이 아니고, $E$가 유한집합이거나 여집합이 유한집합이면 가측입니다. 그래서 $\mathcal{M}(\mu^*)$는 집합대수이지만, 가측인 한 점 집합들의 합집합인 짝수 전체가 가측이 아니므로 σ-대수가 아닙니다.
:::

## 확인 질문

:::check[$E$가 가측이고 $F$는 $E$와 서로소인 아무 집합이면 $\mu^*(E \cup F) = \mu^*(E) + \mu^*(F)$인가?]
그렇습니다. $T = E \cup F$를 $E$로 자르면 $T \cap E = E$이고 $T - E = F$입니다. 두 집합 가운데 하나만 가측이면 됩니다.
:::

:::check[증명의 어느 곳에서 집합을 무한히 많이 한꺼번에 골랐는가?]
그런 곳이 없습니다. 집합열 $(E_n)$은 처음부터 주어져 있고, 서로소로 바꾼 열도 식으로 정해집니다. 가산 준가법 (OM3)도 가정입니다.
:::
