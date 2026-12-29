---
title: 보어 집합
title_en: Bohr Sets
aliases: [보어 집합과 반지름, 법 N의 보어 집합, Bohr set, Bohr neighbourhood, Bohr neighborhood]
kind: definition
field: combinatorics
msc: ["11B30", "11K60", "43A25"]
level: undergrad
summary: 법 N 의 정수 가운데 정해진 진동수들을 곱해 N 으로 나눈 값이 모두 정수에 가까운 것 전체의 집합을 보어 집합이라 한다. 몇 개의 지표의 값이 모두 1 에 가까운 원소들의 집합이고, 더하면 반지름이 더해진다. 반지름이 4분의 1 이면 지표의 실수부가 0 이상이라는 조건과 같다.
requires: [set, subset, set-operations, absolute-value, real-number-arithmetic, order-properties-of-reals, integers-modulo-n, number-groups, group, subgroup, subgroup-examples, complex-number, modulus-of-complex-number, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, roots-of-unity, dual-group-of-finite-abelian-group, dual-group-examples, cosine-inequality-for-shears, sumset]
sources:
  - ref: green-ruzsa-freiman-theorem
    loc: "1. Introduction, Bohr set 의 정의, p. 2"
    checked: original
    note: "출처는 유한 아벨군과 지표의 집합 Γ 에 대하여 정의하고, 지표의 값의 편각을 2π 로 나눈 것의 절댓값이 ρ 이하라는 조건을 쓴다. 이 항목은 법 N 의 정수로 좁히고 지표를 정수 γ 로 적어, 같은 조건을 γx/N 에서 가장 가까운 정수까지의 거리로 쓴다."
  - ref: sanders-structure-of-set-addition
    loc: "9절, 진동수 집합 Γ 와 너비 δ 의 Bohr set 의 정의, p. 24"
    checked: original
    note: "Sanders 는 |γ(x) − 1| ≤ δ 라는 조건을 쓴다. 지표의 값이 1 에 가깝다는 것을 편각이 아니라 두 복소수의 거리로 재므로, 같은 집합을 주는 너비의 값이 이 항목의 반지름과 다르다. 두 원소의 합에서는 그 거리가 더해진 것 이하라는 삼각부등식을 적는데, (3)과 같은 발상이다."
  - ref: zhang-roth-type-theorems
    loc: "4.1.3. Density Increment Strategy, Bohr set 의 정의와 Lemma 4.2, p. 8; Definition 4.6 앞, p. 10; 4.2. Transference Principle in the Prime Case, p. 12"
    checked: original
    note: "8쪽에서는 유한 아벨군의 지표의 값과 1 의 거리가 ν 이하라는 조건으로 정의하고, 12쪽에서는 법 N 의 정수에서 xr/N 에서 가장 가까운 정수까지의 거리로 적는다. 뒤의 꼴이 이 항목의 정의와 같다. 10쪽에서 보어 집합이 덧셈에 닫혀 있지 않을 수 있다고 짚는데, 반례 '보어 집합은 덧셈에 닫혀 있지 않을 수 있다'가 그 예이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$N$이 자연수라 하자. $\mathbb{Z}_N$과 그 원소 $[x]$는 [[integers-modulo-n|법 n의 정수]]의 것이고 덧셈으로 [[group|아벨군]]이다. 실수 $t$에서 가장 가까운 정수까지의 거리 $\delta_{\mathbb{Z}}(t)$는 [[cosine-inequality-for-shears|전단에 관한 코사인 부등식]]의 진술에서 정한 것이다. 덧셈집합은 [[sumset|덧셈집합]], 지표 $\lambda_\gamma$는 [[dual-group-examples|지표군의 예]]의 (1)의 것이다.

**정의.** $\Gamma \subseteq \mathbb{Z}$이고 $\rho \ge 0$이 실수일 때
$$
\begin{aligned}
&\operatorname{Bohr}(\Gamma, \rho) \\
&\quad = \Bigl\{[x] \in \mathbb{Z}_N : \text{모든 } \gamma \in \Gamma \text{에서} \\
&\qquad\quad \delta_{\mathbb{Z}}\Bigl(\frac{\gamma x}{N}\Bigr) \le \rho\Bigr\}
\end{aligned}
$$
를 진동수 집합 $\Gamma$, 반지름 $\rho$의 **보어 집합**(Bohr set)이라 한다. $x$를 $x + Nt$($t$는 정수)로 바꾸면 $\frac{\gamma x}{N}$에는 정수 $\gamma t$가 더해지고, $\delta_{\mathbb{Z}}$의 값은 정수를 더해도 그대로이다. 따라서 이 조건은 $[x]$의 대표를 고르는 방법에 따르지 않는다. 법 $N$은 기호에 적지 않는다.

다음이 성립한다. 아래에서 $s$, $t$는 실수이고 $\Gamma, \Gamma' \subseteq \mathbb{Z}$이며 $\rho, \rho' \ge 0$이다.

1. (정수까지의 거리) 모든 정수 $k$에서 $\delta_{\mathbb{Z}}(t) \le |t - k|$이고, 등호가 성립하는 정수 $k$가 있다. 또 $\delta_{\mathbb{Z}}(s + t) \le \delta_{\mathbb{Z}}(s) + \delta_{\mathbb{Z}}(t)$이다.
2. (기본 성질)
   - (i) $[0] \in \operatorname{Bohr}(\Gamma, \rho)$이고 $-\operatorname{Bohr}(\Gamma, \rho) = \operatorname{Bohr}(\Gamma, \rho)$이다.
   - (ii) $\Gamma' \subseteq \Gamma$이고 $\rho \le \rho'$이면 $\operatorname{Bohr}(\Gamma, \rho) \subseteq \operatorname{Bohr}(\Gamma', \rho')$이다. 또 $\operatorname{Bohr}(\Gamma \cup \Gamma', \rho) = \operatorname{Bohr}(\Gamma, \rho) \cap \operatorname{Bohr}(\Gamma', \rho)$이다.
   - (iii) $\Gamma = \emptyset$이거나 $\rho \ge \frac{1}{2}$이면 $\operatorname{Bohr}(\Gamma, \rho) = \mathbb{Z}_N$이다.
   - (iv) $\gamma$가 $N$의 배수이면 $\operatorname{Bohr}(\Gamma \cup \{\gamma\}, \rho) = \operatorname{Bohr}(\Gamma, \rho)$이다. $\gamma \equiv \gamma' \pmod N$이면 $\operatorname{Bohr}(\{\gamma\}, \rho) = \operatorname{Bohr}(\{\gamma'\}, \rho)$이다.
3. (더하기) $\operatorname{Bohr}(\Gamma, \rho) + \operatorname{Bohr}(\Gamma, \rho') \subseteq \operatorname{Bohr}(\Gamma, \rho + \rho')$이다. 또 $\operatorname{Bohr}(\Gamma, 0)$은 $\mathbb{Z}_N$의 [[subgroup|부분군]]이다.
4. (지표로 읽기) $\gamma$와 $x$가 정수이면
   $$
   \operatorname{Re} \lambda_\gamma([x]) = \cos\Bigl(2\pi\,\delta_{\mathbb{Z}}\Bigl(\frac{\gamma x}{N}\Bigr)\Bigr)
   $$
   이다. 특히 $\delta_{\mathbb{Z}}\bigl(\frac{\gamma x}{N}\bigr) \le \frac{1}{4}$인 것은 정확히 $\operatorname{Re} \lambda_\gamma([x]) \ge 0$일 때이다. 따라서 $\operatorname{Bohr}(\Gamma, \frac{1}{4})$은 모든 $\gamma \in \Gamma$에서 $\operatorname{Re} \lambda_\gamma(g) \ge 0$인 $g \in \mathbb{Z}_N$ 전체의 집합이다.
:::

:::english
Let $N$ be a positive integer. The set $\mathbb{Z}_N$ and its elements $[x]$ are as in the entry on the integers modulo $n$; it is an abelian group under addition. The distance $\delta_{\mathbb{Z}}(t)$ from a real number $t$ to the nearest integer is the one fixed in the statement of the entry on the cosine inequality for shears. Sumsets are as in the entry on sumsets, and the characters $\lambda_\gamma$ are as in (1) of the entry on examples of dual groups.

**Definition.** For $\Gamma \subseteq \mathbb{Z}$ and a real number $\rho \ge 0$, the set
$$
\begin{aligned}
&\operatorname{Bohr}(\Gamma, \rho) \\
&\quad = \Bigl\{[x] \in \mathbb{Z}_N : \text{for all } \gamma \in \Gamma, \\
&\qquad\quad \delta_{\mathbb{Z}}\Bigl(\frac{\gamma x}{N}\Bigr) \le \rho\Bigr\}
\end{aligned}
$$
is called the **Bohr set** with frequency set $\Gamma$ and radius $\rho$. Replacing $x$ by $x + Nt$ with $t$ an integer adds the integer $\gamma t$ to $\frac{\gamma x}{N}$, and $\delta_{\mathbb{Z}}$ does not change when an integer is added. Hence the condition does not depend on the choice of the representative of $[x]$. The modulus $N$ is not shown in the notation.

The following hold, where $s$, $t$ are real numbers, $\Gamma, \Gamma' \subseteq \mathbb{Z}$ and $\rho, \rho' \ge 0$.

1. (Distance to the integers) $\delta_{\mathbb{Z}}(t) \le |t - k|$ for every integer $k$, and equality holds for some integer $k$. Moreover $\delta_{\mathbb{Z}}(s + t) \le \delta_{\mathbb{Z}}(s) + \delta_{\mathbb{Z}}(t)$.
2. (Basic properties)
   - (i) $[0] \in \operatorname{Bohr}(\Gamma, \rho)$ and $-\operatorname{Bohr}(\Gamma, \rho) = \operatorname{Bohr}(\Gamma, \rho)$.
   - (ii) If $\Gamma' \subseteq \Gamma$ and $\rho \le \rho'$, then $\operatorname{Bohr}(\Gamma, \rho) \subseteq \operatorname{Bohr}(\Gamma', \rho')$. Also $\operatorname{Bohr}(\Gamma \cup \Gamma', \rho) = \operatorname{Bohr}(\Gamma, \rho) \cap \operatorname{Bohr}(\Gamma', \rho)$.
   - (iii) If $\Gamma = \emptyset$ or $\rho \ge \frac{1}{2}$, then $\operatorname{Bohr}(\Gamma, \rho) = \mathbb{Z}_N$.
   - (iv) If $\gamma$ is a multiple of $N$, then $\operatorname{Bohr}(\Gamma \cup \{\gamma\}, \rho) = \operatorname{Bohr}(\Gamma, \rho)$. If $\gamma \equiv \gamma' \pmod N$, then $\operatorname{Bohr}(\{\gamma\}, \rho) = \operatorname{Bohr}(\{\gamma'\}, \rho)$.
3. (Addition) $\operatorname{Bohr}(\Gamma, \rho) + \operatorname{Bohr}(\Gamma, \rho') \subseteq \operatorname{Bohr}(\Gamma, \rho + \rho')$. Also $\operatorname{Bohr}(\Gamma, 0)$ is a subgroup of $\mathbb{Z}_N$.
4. (In terms of characters) For integers $\gamma$ and $x$,
   $$
   \operatorname{Re} \lambda_\gamma([x]) = \cos\Bigl(2\pi\,\delta_{\mathbb{Z}}\Bigl(\frac{\gamma x}{N}\Bigr)\Bigr).
   $$
   In particular $\delta_{\mathbb{Z}}\bigl(\frac{\gamma x}{N}\bigr) \le \frac{1}{4}$ exactly when $\operatorname{Re} \lambda_\gamma([x]) \ge 0$. Hence $\operatorname{Bohr}(\Gamma, \frac{1}{4})$ is the set of all $g \in \mathbb{Z}_N$ with $\operatorname{Re} \lambda_\gamma(g) \ge 0$ for all $\gamma \in \Gamma$.
:::

## 직관

둘레에 눈금 $N$개를 새긴 바퀴를 생각합시다. 진동수 $\gamma$의 바퀴는 $x$가 $1$ 늘 때마다 $\gamma$칸씩 돕니다. $\delta_{\mathbb{Z}}(\gamma x / N)$은 $x$번 움직인 뒤 바퀴가 출발점에서 얼마나 떨어졌는지를 한 바퀴를 $1$로 하여 잰 것입니다. 보어 집합은 $\Gamma$의 모든 바퀴가 동시에 출발점 가까이 돌아와 있는 $x$들의 모임입니다.

반지름이 $0$이면 모든 바퀴가 정확히 출발점에 있어야 하고, 이런 $x$들은 부분군을 이룹니다. 반지름이 양수이면 더할 때마다 어긋남이 조금씩 쌓이므로 부분군이 되지 않을 수 있습니다. 그래도 (3)처럼 어긋남이 더해지는 만큼만 커집니다. 보어 집합은 부분군이 거의 없는 군에서 부분군의 구실을 하는 집합입니다. $N$이 큰 소수이면 $\mathbb{Z}_N$의 부분군은 두 개뿐이지만 보어 집합은 많이 있습니다.

(4)는 이 집합을 푸리에 해석과 이어 줍니다. 바퀴가 출발점에서 한 바퀴의 4분의 1 안에 있으면 지표의 값은 복소평면의 오른쪽 반에 놓입니다.

## 성질의 증명

:::idea
$\delta_{\mathbb{Z}}(t)$가 정수까지의 거리 가운데 가장 작은 것임을 먼저 보입니다. 나머지는 그 삼각부등식과 코사인의 부호에서 나옵니다.
:::

:::hint
$|u| \le \frac{1}{2}$이면 $\delta_{\mathbb{Z}}(u) = |u|$이고, $|u| > \frac{1}{2}$이면 $\delta_{\mathbb{Z}}(u) \le \frac{1}{2} < |u|$입니다.
:::

:::hint
(4)에서 $t = \frac{\gamma x}{N}$은 어떤 정수 $k$에 대하여 $k + \delta_{\mathbb{Z}}(t)$이거나 $k - \delta_{\mathbb{Z}}(t)$입니다. 코사인은 주기가 $2\pi$이고 짝함수입니다.
:::

:::proof
전단에 관한 코사인 부등식의 (1)을 이 증명에서 (D)로 쓴다. (D)에 의해 $0 \le \delta_{\mathbb{Z}}(t) \le \frac{1}{2}$이고, $t = k + \delta_{\mathbb{Z}}(t)$이거나 $t = k - \delta_{\mathbb{Z}}(t)$인 정수 $k$가 있으며, $\delta_{\mathbb{Z}}$의 값은 정수를 더하거나 부호를 바꾸어도 그대로이다.

**(1)** (D)의 정수 $k$에서 $|t - k| = \delta_{\mathbb{Z}}(t)$이다. 이제 $k$가 아무 정수이고 $u = t - k$라 하자. $\delta_{\mathbb{Z}}(t) = \delta_{\mathbb{Z}}(u)$이다. $|u| \le \frac{1}{2}$이면 $u$는 $0 + |u|$이거나 $0 - |u|$이므로 (D)에 의해 $\delta_{\mathbb{Z}}(u) = |u|$이다. $|u| > \frac{1}{2}$이면 $\delta_{\mathbb{Z}}(u) \le \frac{1}{2} < |u|$이다. 어느 경우에나 $\delta_{\mathbb{Z}}(t) \le |t - k|$이다.

$|s - k| = \delta_{\mathbb{Z}}(s)$, $|t - k'| = \delta_{\mathbb{Z}}(t)$인 정수 $k$, $k'$을 잡으면
$$
\begin{aligned}
\delta_{\mathbb{Z}}(s + t) &\le |s + t - (k + k')| \\
&\le |s - k| + |t - k'| \\
&= \delta_{\mathbb{Z}}(s) + \delta_{\mathbb{Z}}(t)
\end{aligned}
$$
이다.

**(2)** (i) $\delta_{\mathbb{Z}}(0) = 0$이고 $\delta_{\mathbb{Z}}\bigl(\frac{\gamma(-x)}{N}\bigr) = \delta_{\mathbb{Z}}\bigl(\frac{\gamma x}{N}\bigr)$이다. (ii) 조건을 줄이거나 늦추면 집합이 커지고, 합집합의 조건은 두 조건을 모두 만족하는 것이다. (iii) $\Gamma = \emptyset$이면 조건이 없고, $\delta_{\mathbb{Z}}$의 값은 언제나 $\frac{1}{2}$ 이하이다. (iv) $\gamma$가 $N$의 배수이면 $\frac{\gamma x}{N}$은 정수이므로 $\delta_{\mathbb{Z}}\bigl(\frac{\gamma x}{N}\bigr) = 0 \le \rho$이다. $\gamma \equiv \gamma' \pmod N$이면 $\frac{\gamma x}{N} - \frac{\gamma' x}{N}$는 정수이므로 두 거리가 같다.

**(3)** $[x] \in \operatorname{Bohr}(\Gamma, \rho)$이고 $[y] \in \operatorname{Bohr}(\Gamma, \rho')$이면 (1)에 의해 모든 $\gamma \in \Gamma$에서 $\delta_{\mathbb{Z}}\bigl(\frac{\gamma(x + y)}{N}\bigr) \le \rho + \rho'$이다. $\rho = \rho' = 0$으로 두면 $\operatorname{Bohr}(\Gamma, 0)$은 덧셈에 닫혀 있고, (2)의 (i)에 의해 $[0]$을 원소로 가지며 부호를 바꾸는 것에도 닫혀 있다.

**(4)** $t = \frac{\gamma x}{N}$이라 하자. [[roots-of-unity|1 의 거듭제곱근]]의 (2)에 의해 $\lambda_\gamma([x]) = \omega_N^{\gamma x} = \exp(2\pi i\,\gamma x / N)$이고, 그 실수부는 $\cos(2\pi t)$이다. (D)의 정수 $k$를 잡으면 $2\pi t$는 $2\pi k + 2\pi\delta_{\mathbb{Z}}(t)$이거나 $2\pi k - 2\pi\delta_{\mathbb{Z}}(t)$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기]]의 (2)와 [[cosine-and-sine|코사인과 사인]]의 (3)에 의해 $\cos(2\pi t) = \cos(2\pi\delta_{\mathbb{Z}}(t))$이다.

$\theta = 2\pi\delta_{\mathbb{Z}}(t)$라 하면 $0 \le \theta \le \pi$이다. $\delta_{\mathbb{Z}}(t) \le \frac{1}{4}$이면 $0 \le \theta \le \frac{\pi}{2}$이므로 [[definition-of-pi|원주율]]의 (6)에 의해 $\cos\theta \ge 0$이다. $\delta_{\mathbb{Z}}(t) > \frac{1}{4}$이면 $-\frac{\pi}{2} < \theta - \pi \le 0$이므로 원주율의 (2)의 (iii)에 의해 $\cos(\theta - \pi) > 0$이고, 삼각함수의 주기의 (2)에 의해 $\cos\theta = -\cos(\theta - \pi) < 0$이다. 마지막 문장은 $\Gamma$의 모든 $\gamma$에 이것을 쓴 것이다.
:::

## 예시와 반례

:::example[진동수가 하나와 둘일 때]
$N = 13$이고 $\rho = \frac{1}{4}$이라 합시다. 조건 $\delta_{\mathbb{Z}}(\gamma x / 13) \le \frac{1}{4}$은 $\gamma x$에서 가장 가까운 $13$의 배수까지의 거리가 $3$ 이하라는 것과 같습니다. $\Gamma = \{1\}$이면 보어 집합은 $\{[-3], [-2], \dots, [3]\}$입니다. $\Gamma = \{1, 5\}$이면 이 가운데 $5x$도 $13$의 배수에서 $3$ 이내인 것만 남습니다. $5 \cdot 1 = 5$는 안 되고, $5 \cdot 2 = 13 - 3$과 $5 \cdot 3 = 13 + 2$는 됩니다. 따라서 $\operatorname{Bohr}(\{1, 5\}, \frac{1}{4}) = \{[0], [2], [-2], [3], [-3]\}$입니다.
:::

:::example[부분군이 되는 보어 집합]
$N = 12$, $\Gamma = \{3\}$, $\rho = \frac{1}{5}$이라 합시다. $\frac{3x}{12} = \frac{x}{4}$에서 가장 가까운 정수까지의 거리는 $0$, $\frac{1}{4}$, $\frac{1}{2}$ 가운데 하나이므로, $\frac{1}{5}$ 이하인 것은 $0$일 때뿐입니다. 그래서 보어 집합은 $\{[0], [4], [8]\}$이고 부분군입니다. 반지름을 $0$으로 해도 같은 집합입니다.
:::

:::counterexample[보어 집합은 덧셈에 닫혀 있지 않을 수 있다]
첫째 예의 $B = \operatorname{Bohr}(\{1, 5\}, \frac{1}{4}) \subseteq \mathbb{Z}_{13}$에서 $[2], [3] \in B$이지만 $[5] \notin B$입니다. $5$는 $13$의 배수에서 $5$만큼 떨어져 있기 때문입니다. (3)이 말하는 것은 $[5] \in \operatorname{Bohr}(\{1, 5\}, \frac{1}{2})$이고, 이것은 (2)의 (iii)에 의해 언제나 맞는 말입니다.
:::

## 확인 질문

:::check[$N = 1$이면 보어 집합은 어떻게 되나요?]
$\mathbb{Z}_1 = \{[0]\}$이고 (2)의 (i)에 의해 $[0]$은 언제나 보어 집합에 속하므로, 모든 $\Gamma$와 $\rho$에서 보어 집합은 $\mathbb{Z}_1$ 전체입니다. 모든 정수가 $1$의 배수이므로 (2)의 (iv)로도 알 수 있습니다.
:::

:::check[$\operatorname{Bohr}(\Gamma, \frac{1}{8})$의 원소 둘을 더하면 지표의 값에 대해 무엇을 알 수 있나요?]
(3)에 의해 합은 $\operatorname{Bohr}(\Gamma, \frac{1}{4})$에 속합니다. 그러면 (4)에 의해 모든 $\gamma \in \Gamma$에서 $\operatorname{Re}\lambda_\gamma$의 값이 $0$ 이상입니다.
:::
