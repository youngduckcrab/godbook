---
title: 절단으로 하는 유효저항의 어림
title_en: Lower Bound for Effective Resistance by Cuts
aliases: [층마다의 전도도로 하는 어림, 절단에 의한 하계, cut bound for effective resistance, shorting levels]
kind: lemma
field: probability
msc: ["31C20", "94C05", "60J45"]
level: undergrad
summary: 회로망의 점들을 이웃끼리 층이 많아야 하나만 다르게 층으로 나누면, 가장 낮은 층에서 어떤 높이 바깥까지의 유효저항이 이웃한 두 층 사이의 전도도의 합의 역수를 모두 더한 것 이상이라는 것을 증명한다. 등호가 성립하는 조건을 점마다 위아래로 나가는 전도도의 비로 적고, 한 점에서 걸음 수로 층을 나눈 경우를 함께 적는다.
requires: [weighted-network, harmonic-function-on-a-network, greens-identity-on-a-network, effective-conductance, energy-on-a-network, dirichlet-principle-on-a-network, set-operations, subset-of-finite-set, real-number-arithmetic, order-properties-of-reals, well-ordering-principle, sum-over-a-finite-set]
proof: full
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "2.1.7 One Dimension is easy, but what about higher dimensions? (p.72); 2.1.9 (p.74); 2.2.2 The Shorting Law and the Cutting Law; Rayleigh's idea (p.74–75); 2.2.3 The plane is easy (p.75–77), Exercise 2.2.2 (p.77); 2.2.5 Trees are easy to analyze (p.77–79)"
    checked: original
    note: "출처 2.2.3 은 평면의 격자에서 원점을 둘러싼 정사각형 위의 점들을 하나로 묶고, 이웃한 두 정사각형 사이의 저항 1 인 변 8n + 4 개를 병렬로 합쳐 저항 1/(8n + 4)의 직렬로 만든 뒤, 묶으면 저항이 줄기만 한다는 것으로 원래 회로망의 저항을 아래에서 누른다. (2)는 이 방법을 층을 나누는 함수 λ 로 일반화한 것이고, 묶은 회로망을 만드는 대신 층마다 상수인 함수의 에너지를 바로 셈한다. 출처 p.79 는 두 갈래로 뻗는 나무에서 같은 세대의 점들의 전압이 같아 묶어도 저항이 그대로라고 하는데, (3)의 등호 조건이 성립하는 경우이다. p.72 는 평면 격자에서 원점과 거리 3 인 점들 사이에 전압을 걸면 거리 2 인 점들의 전압이 서로 다르고, 그래서 저항이 층 사이의 저항의 합으로 적히지 않는다고 말한다. 예시 '열여섯 점 바둑판에서는 등호가 깨진다'가 같은 현상이다. Exercise 2.2.2(p.77)는 묶는 방법으로 격자의 원점에서 거리 3 인 점들로 벗어날 확률을 어림해 정확한 값과 견주게 하는데, (4)에서 r = 2 인 경우이다. p.74 는 레일리의 방법을 무작위 걷기에 처음 쓴 사람이 C. St. J. A. Nash-Williams 인 것으로 보인다고 하며, 그가 묶는 방법으로 2차원 격자의 걷기가 되돌아옴을 보였다고 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망, 연결 회로망, $D_k(o)$는 [[weighted-network|회로망과 전도도]]의 것이고, $\{0, \dots, r\}$은 $0 \le k \le r$인 정수 $k$ 전체의 집합이다. 가정 (F)와 $\operatorname{Reff}$는 [[effective-conductance|유효 전도도와 유효저항]]의 것이고, 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. $(V, c)$는 연결 회로망이고 $V$는 무한집합이어도 된다.

**층.** $r$은 $0$ 이상인 정수이고, $V$의 점마다 $0$ 이상인 정수를 주는 함수 $\lambda$가 다음을 만족한다고 하자.

- (i) $\{x \in V : \lambda(x) \le r\}$은 유한집합이다.
- (ii) $\lambda(x) = 0$인 $x$가 있고, $\lambda(x) \ge r + 1$인 $x$가 있다.
- (iii) $c(x, y) > 0$이면 $|\lambda(x) - \lambda(y)| \le 1$이다.

$A = \{x \in V : \lambda(x) = 0\}$, $B = \{x \in V : \lambda(x) \ge r + 1\}$로 두고, $k \in \{0, \dots, r\}$에 대하여
$$
\begin{aligned}
&\mathbf{P}_k = \{(x, y) \in V \times V : \\
&\qquad c(x, y) > 0,\ \lambda(x) = k, \\
&\qquad \lambda(y) = k + 1\}, \\
&S_k = \sum_{(x, y) \in \mathbf{P}_k} c(x, y)
\end{aligned}
$$
로 쓴다. $S_k$는 층 $k$와 층 $k + 1$ 사이의 전도도를 모두 더한 것이다. 다음이 성립한다.

1. ($S_k$는 양수) $(V, c)$, $A$, $B$는 (F)를 만족한다. $\mathbf{P}_k$는 공집합이 아닌 유한집합이고 $S_k > 0$이다.
2. (절단의 어림)
   $$
   \operatorname{Reff}(A, B) \ge \sum_{k \in \{0, \dots, r\}} \frac{1}{S_k}
   $$
   이다.
3. (등호) $x \in V$에 대하여 $\lambda(y) = \lambda(x) + 1$인 이웃 $y$에서 더한 $c(x, y)$의 합을 $c^+(x)$, $\lambda(y) = \lambda(x) - 1$인 이웃 $y$에서 더한 합을 $c^-(x)$라 하자. (2)에서 등호가 성립하는 것은 정확히 $1 \le \lambda(x) \le r$인 모든 $x \in V$에서
   $$
   \frac{c^+(x)}{S_{\lambda(x)}} = \frac{c^-(x)}{S_{\lambda(x) - 1}}
   $$
   일 때이다.
4. (걸음 수로 나눈 층) $o \in V$이고 $D_r(o) \ne V$이면
   $$
   \begin{aligned}
   &\operatorname{Reff}(\{o\}, V - D_r(o)) \\
   &\quad \ge \sum_{k \in \{0, \dots, r\}} \frac{1}{S_k(o)}
   \end{aligned}
   $$
   이다. 여기서 $S_k(o)$는 $x \in D_k(o)$, $y \in V - D_k(o)$이고 $c(x, y) > 0$인 순서쌍 $(x, y)$ 전체에서 더한 $c(x, y)$의 합이고, 양수이다.
:::

:::english
Networks, connected networks and $D_k(o)$ are as in the entry on networks and conductances, and $\{0, \dots, r\}$ is the set of all integers $k$ with $0 \le k \le r$. Assumption (F) and $\operatorname{Reff}$ are as in the entry on effective conductance, and sums over finite sets are as in the entry on sums over a finite set. Let $(V, c)$ be a connected network; $V$ may be infinite.

**Levels.** Let $r$ be a nonnegative integer and let $\lambda$ be a function that assigns to each point of $V$ a nonnegative integer, such that the following hold.

- (i) The set $\{x \in V : \lambda(x) \le r\}$ is finite.
- (ii) There is an $x$ with $\lambda(x) = 0$, and there is an $x$ with $\lambda(x) \ge r + 1$.
- (iii) If $c(x, y) > 0$, then $|\lambda(x) - \lambda(y)| \le 1$.

Put $A = \{x \in V : \lambda(x) = 0\}$ and $B = \{x \in V : \lambda(x) \ge r + 1\}$, and for $k \in \{0, \dots, r\}$ write
$$
\begin{aligned}
&\mathbf{P}_k = \{(x, y) \in V \times V : \\
&\qquad c(x, y) > 0,\ \lambda(x) = k, \\
&\qquad \lambda(y) = k + 1\}, \\
&S_k = \sum_{(x, y) \in \mathbf{P}_k} c(x, y).
\end{aligned}
$$
Thus $S_k$ is the total conductance between level $k$ and level $k + 1$. The following hold.

1. ($S_k$ is positive) $(V, c)$, $A$, $B$ satisfy (F). The set $\mathbf{P}_k$ is finite and nonempty, and $S_k > 0$.
2. (The cut bound)
   $$
   \operatorname{Reff}(A, B) \ge \sum_{k \in \{0, \dots, r\}} \frac{1}{S_k}.
   $$
3. (Equality) For $x \in V$ let $c^+(x)$ be the sum of $c(x, y)$ over the neighbors $y$ with $\lambda(y) = \lambda(x) + 1$, and let $c^-(x)$ be the sum over the neighbors $y$ with $\lambda(y) = \lambda(x) - 1$. Equality holds in (2) exactly when
   $$
   \frac{c^+(x)}{S_{\lambda(x)}} = \frac{c^-(x)}{S_{\lambda(x) - 1}}
   $$
   for every $x \in V$ with $1 \le \lambda(x) \le r$.
4. (Levels given by the number of steps) If $o \in V$ and $D_r(o) \ne V$, then
   $$
   \begin{aligned}
   &\operatorname{Reff}(\{o\}, V - D_r(o)) \\
   &\quad \ge \sum_{k \in \{0, \dots, r\}} \frac{1}{S_k(o)}.
   \end{aligned}
   $$
   Here $S_k(o)$ is the sum of $c(x, y)$ over all ordered pairs $(x, y)$ with $x \in D_k(o)$, $y \in V - D_k(o)$ and $c(x, y) > 0$, and it is positive.
:::

## 직관

층층이 쌓인 건물을 생각합시다. 이웃한 점은 같은 층이거나 바로 위아래 층에 있습니다. 바닥층에서 $r + 1$층 이상으로 가는 흐름은 어떻게 돌아가든 $0$층과 $1$층 사이, $1$층과 $2$층 사이를 차례로 모두 건너야 합니다. 층 $k$와 층 $k + 1$ 사이를 잇는 전도도가 모두 $S_k$이면 거기를 건너는 데만 저항이 적어도 $\frac{1}{S_k}$ 듭니다. 이것을 층마다 더한 것이 어림입니다.

저항이 이보다 클 수 있는 까닭은 한 층에서 전류가 많이 들어온 점과 위로 나가기 쉬운 점이 어긋날 수 있기 때문입니다. 한 층의 점들을 모두 하나로 묶으면 이런 어긋남이 사라지고 한 줄이 되는데, 그 줄의 저항이 바로 $\frac{1}{S_k}$의 합입니다. 증명은 묶은 줄의 전압을 원래 회로망의 함수로 되돌려 놓고 에너지를 셈하는 것입니다. (3)은 같은 층의 점들이 처음부터 전압이 같아서 묶어도 달라지지 않는 경우를 가려냅니다.

가정 (iii)이 쓰이는 곳은 두 군데입니다. 층을 건너뛰는 변이 없어야 $S_k$가 층 사이를 건너는 전도도를 빠짐없이 세고, 만든 함수의 차가 변마다 한 층의 몫뿐입니다. 연결 회로망이라는 가정은 $S_k$가 $0$이 아니라는 데 쓰입니다.

## 증명

:::idea
층마다 상수이고 층 $k$와 층 $k + 1$ 사이에서 $\frac{1}{S_k}$에 비례하게 떨어지는 함수의 에너지를 셈해 디리클레 원리에 넣는다. 등호는 이 함수가 전압일 때, 곧 안쪽에서 조화일 때이다.
:::

:::hint
$\sum \frac{1}{S_k} = T$라 할 때, $A$에서 $1$, $B$에서 $0$이 되려면 층 $k$에서 층 $k + 1$로 얼마나 떨어져야 합니까? 그 함수의 에너지를 층 사이마다 모아 셈합니다.
:::

:::proof
**(1)의 증명.** $A$와 $B$는 (ii)에 의해 공집합이 아니고 서로소이다. $A$와 $V - (A \cup B)$는 $V - B = \{x \in V : \lambda(x) \le r\}$의 부분집합이므로 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]). 그래서 (F)가 성립한다. $k \in \{0, \dots, r\}$이면 $\mathbf{P}_k \subseteq \mathbf{E}(V - B)$이므로 $\mathbf{P}_k$는 유한집합이다. 여기서 $\mathbf{E}(V - B)$는 [[greens-identity-on-a-network|회로망의 부분합 공식]]의 것이다. $W = \{x \in V : \lambda(x) \le k\}$는 $A$를 품고 $B$와 서로소이므로 공집합도 $V$도 아니다. 회로망과 전도도의 (4)에 의해 $c(x, y) > 0$, $\lambda(x) \le k$, $\lambda(y) \ge k + 1$인 $x$, $y$가 있다. (iii)에 의해 $\lambda(y) \le \lambda(x) + 1 \le k + 1$이므로 $\lambda(y) = k + 1$이고 $\lambda(x) = k$이다. 곧 $(x, y) \in \mathbf{P}_k$이다. $S_k$는 양수인 항들의 합이므로 양수이다.

**(2)의 증명.** $T = \sum_{k \in \{0, \dots, r\}} \frac{1}{S_k}$이라 하면 $T > 0$이다. $x \in V$에 대하여
$$
f(x) = \frac{1}{T} \sum_{\substack{j \in \{0, \dots, r\} \\ j \ge \lambda(x)}} \frac{1}{S_j}
$$
로 두자. $\lambda(x) = 0$이면 $f(x) = 1$이고, $\lambda(x) \ge r + 1$이면 빈 집합 위의 합이라 $f(x) = 0$이다. $0 \le k \le r$이고 $\lambda(x) = k$, $\lambda(y) = k + 1$이면 두 합은 $j = k$인 항 하나만 다르므로
$$
f(x) - f(y) = \frac{1}{T S_k}
$$
이다. 이 등식을 층 사이의 식이라 부르자. $\lambda(x) = \lambda(y)$이면 $f(x) = f(y)$이다.

$f$는 $B$에서 상수이므로 에너지가 정해진다([[energy-on-a-network|함수의 에너지와 흐름의 에너지]]). $(x, y) \in \mathbf{E}(V - B)$는 (iii)에 의해 다음 셋 가운데 하나이다: $\lambda(x) = \lambda(y)$이거나, 한 $k \in \{0, \dots, r\}$에서 $(x, y) \in \mathbf{P}_k$이거나, 한 $k \in \{0, \dots, r\}$에서 $(y, x) \in \mathbf{P}_k$이다. $x$, $y$ 가운데 하나에서 $\lambda \le r$이므로 두 층의 낮은 쪽은 $r$ 이하이다. 첫째 경우의 항은 $0$이고, $(x, y) \in \mathbf{P}_k$의 항과 $(y, x)$의 항은 같다. 거꾸로 $\mathbf{P}_k$의 원소와 그것을 뒤집은 순서쌍은 모두 $\mathbf{E}(V - B)$에 든다. 따라서 $k$마다 나누어 더하면(유한집합 위의 합의 (3), (5), (6))
$$
\begin{aligned}
\operatorname{En}(f) &= \sum_{k \in \{0, \dots, r\}} \sum_{(x, y) \in \mathbf{P}_k} \frac{c(x, y)}{T^2 S_k^2} \\
&= \frac{1}{T^2} \sum_{k \in \{0, \dots, r\}} \frac{1}{S_k} = \frac{1}{T}
\end{aligned}
$$
이다. [[dirichlet-principle-on-a-network|회로망의 디리클레 원리]]의 (3)에 의해 $0 < \operatorname{Ceff}(A, B) \le \frac{1}{T}$이고, 역수를 잡으면 $\operatorname{Reff}(A, B) \ge T$이다.

**(3)의 증명.** (2)에서 등호가 성립하는 것은 정확히 $\operatorname{En}(f) = \operatorname{Ceff}(A, B)$일 때이고, 디리클레 원리의 (2)에 의해 이것은 정확히 $f$가 $V - (A \cup B) = \{x \in V : 1 \le \lambda(x) \le r\}$에서 조화일 때이다. 이 집합의 점 $x$에서 $k = \lambda(x)$라 하면 $1 \le k \le r$이다. 같은 층의 이웃은 $\mathrm{L}_c f(x)$에 $0$을 보태고, 층 사이의 식에 의해 층 $k + 1$의 이웃 $y$에서는 $f(x) - f(y) = \frac{1}{T S_k}$, 층 $k - 1$의 이웃 $y$에서는 $f(x) - f(y) = -\frac{1}{T S_{k-1}}$이므로
$$
\mathrm{L}_c f(x) = \frac{1}{T} \left( \frac{c^+(x)}{S_k} - \frac{c^-(x)}{S_{k-1}} \right)
$$
이다. $\mathrm{L}_c$와 조화는 [[harmonic-function-on-a-network|회로망 위의 조화함수]]의 것이다. 이 수가 $0$이라는 것이 진술의 조건이다.

**(4)의 증명.** 회로망과 전도도의 (3)에 의해 $x \in V$마다 $x \in D_k(o)$인 $0$ 이상인 정수 $k$가 있다. 그 가운데 가장 작은 것([[well-ordering-principle]])을 $\lambda(x)$라 하자. $D_k(o) \subseteq D_{k+1}(o)$이므로 $\lambda(x) \le k$인 것은 정확히 $x \in D_k(o)$일 때이다. $D_r(o)$는 유한집합이므로 (i)이 성립한다. $D_0(o) = \{o\}$이고 $D_r(o) \ne V$이므로 (ii)가 성립한다. $c(x, y) > 0$이면 회로망과 전도도의 (2)의 (iii)에 의해 $\lambda(y) \le \lambda(x) + 1$이고, 대칭이므로 $\lambda(x) \le \lambda(y) + 1$이다. 그래서 (iii)이 성립한다. $A = \{o\}$, $B = V - D_r(o)$이다. $c(x, y) > 0$이고 $\lambda(x) \le k < \lambda(y)$이면 (1)의 증명에서처럼 $\lambda(x) = k$, $\lambda(y) = k + 1$이므로 $S_k(o) = S_k$이고, (1)과 (2)를 쓰면 된다.
:::

## 예시와 반례

:::example[아홉 점 바둑판의 마주 보는 두 귀퉁이]
$V = \{0, 1, 2\} \times \{0, 1, 2\}$이고 한 좌표가 같고 다른 좌표가 $1$ 차이 나는 두 점 사이의 전도도가 $1$인 회로망에서 $\lambda(p, q) = p + q$, $r = 3$으로 둡니다. $A = \{(0, 0)\}$, $B = \{(2, 2)\}$이고 $S_0, S_1, S_2, S_3$은 $2, 4, 4, 2$이므로 $\operatorname{Reff}(A, B) \ge \frac{1}{2} + \frac{1}{4} + \frac{1}{4} + \frac{1}{2} = \frac{3}{2}$입니다. (3)의 조건을 보면 $(1, 0)$에서 $\frac{2}{4} = \frac{1}{2}$, $(1, 1)$에서 $\frac{2}{4} = \frac{2}{4}$, $(2, 0)$에서 $\frac{1}{4} = \frac{1}{4}$, $(2, 1)$에서 $\frac{1}{2} = \frac{2}{4}$이고 나머지는 대칭으로 같습니다. 그래서 유효저항은 정확히 $\frac{3}{2}$입니다.
:::

:::example[열여섯 점 바둑판에서는 등호가 깨진다]
$V = \{0, 1, 2, 3\} \times \{0, 1, 2, 3\}$에서 같은 방법으로 $\lambda(p, q) = p + q$, $r = 5$로 두면 $S_k$는 차례로 $2, 4, 6, 6, 4, 2$이고 어림은 $\frac{1}{2} + \frac{1}{4} + \frac{1}{6} + \frac{1}{6} + \frac{1}{4} + \frac{1}{2} = \frac{11}{6}$입니다. $(1, 1)$에서 $c^+ = c^- = 2$인데 $\frac{2}{6} \ne \frac{2}{4}$이므로 등호는 성립하지 않습니다. 연립방정식을 풀어 얻는 실제 값은 $\frac{13}{7}$이고, 두 수의 차는 $\frac{1}{42}$입니다.
:::

:::counterexample[층을 건너뛰는 변이 있는 삼각형]
점 $o$, $p$, $q$에서 $c(o, p) = c(p, q) = 1$, $c(o, q) = 4$이고 대칭이며 나머지가 $0$이라 합시다. $\lambda(o) = 0$, $\lambda(p) = 1$, $\lambda(q) = 2$, $r = 1$로 두면 $S_0 = S_1 = 1$이라 어림의 오른쪽은 $2$이지만, $\operatorname{Reff}(o, q) = \frac{1}{4 + \frac{1}{2}} = \frac{2}{9}$입니다. $o$와 $q$ 사이의 변이 층을 건너뛰어 (iii)이 깨졌기 때문입니다.
:::

## 확인 질문

:::check[$r = 0$ 이면 (2)는 무엇을 말하는가?]
$V - (A \cup B) = \emptyset$이고 $\operatorname{Reff}(A, B) \ge \frac{1}{S_0}$입니다. (3)의 조건을 확인할 점이 없으므로 등호가 성립합니다. $S_0$은 $A$의 점과 $B$의 점 사이의 전도도를 모두 더한 것이고, 이것이 유효 전도도입니다.
:::

:::check[같은 층의 점끼리 변을 더 놓으면 어림과 유효저항은 어떻게 되는가?]
어림은 그대로입니다. $S_k$는 다른 층 사이의 전도도만 셉니다. (3)의 조건에도 같은 층의 변은 나오지 않으므로, 등호가 성립하던 회로망에서는 유효저항도 그대로입니다. 등호가 성립하지 않던 회로망에서는 유효저항이 줄 수 있지만, 조건이 여전히 깨져 있으므로 어림보다 큽니다.
:::
