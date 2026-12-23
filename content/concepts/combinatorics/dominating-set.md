---
title: 지배집합과 그 크기의 어림
title_en: Dominating Sets and a Bound on Their Size
aliases: [지배집합, 작은 지배집합의 존재, dominating set, domination bound, minimum degree and domination]
kind: theorem
field: combinatorics
msc: ["05C69", "05D40"]
level: undergrad
summary: "그래프의 지배집합은 나머지 꼭짓점마다 이웃을 하나 이상 갖는 꼭짓점의 집합이다. 꼭짓점이 n개이고 모든 차수가 d 이상이면 원소가 n(1 + ln(d + 1))/(d + 1) 개 이하인 지배집합이 있다는 것을, 꼭짓점을 무작위로 고른 뒤 빠진 꼭짓점을 더하는 방법으로 증명한다."
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, finite-set, number-of-elements-is-unique, disjoint-union-count, image-of-finite-set, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, sum-over-a-finite-set, graph, degree-and-handshake-lemma, bounds-for-chromatic-number, natural-logarithm, exponential-function, laws-of-exponential-function, discrete-probability-space, properties-of-probability, mutually-independent-events, product-probability-space, random-variable-and-its-distribution, expectation, linearity-of-expectation, expectation-by-indicators, first-moment-principle]
proof: full
sources:
  - ref: grinberg-introduction-to-graph-theory
    loc: "2.13. Dominating sets, 2.13.1. Definition and basic facts, Definition 2.13.1 과 Example 2.13.2 와 그 뒤의 목록, p. 57; Definition 2.13.3, Proposition 2.13.4, Exercise 2.17, Exercise 2.18, Exercise 2.19, p. 58–59"
    checked: original
    note: "정의는 Definition 2.13.1 이다. p. 57 의 목록은 V 가 늘 지배집합이라는 것, 완전그래프에서는 공집합이 아닌 부분집합이 모두, 변이 없는 그래프에서는 V 만 지배집합이라는 것을 적고, p. 58 은 고립된 꼭짓점(차수가 0인 꼭짓점)이 모든 지배집합에 든다고 적는다. (1)과 (2)가 이것이다. Proposition 2.13.4 는 고립된 꼭짓점이 없는 그래프에 원소가 |V|/2 개 이하인 지배집합이 있다는 것이고, 연결 그래프에서 한 꼭짓점까지의 거리의 홀짝으로 보이는 길을 Exercise 2.19 로 낸다. (5)에 d = 1 을 넣으면 (1 + ln 2)/2 배여서 이 명제보다 약하고, d 가 크면 (5)가 더 작다. Exercise 2.17 은 사이클 모양의 그래프의 가장 작은 지배집합의 크기를 묻는다. 예시 '사이클 모양의 그래프에서 어림과 참값'은 꼭짓점이 여섯인 경우이다."
  - ref: keller-trotter-applied-combinatorics
    loc: "The Probabilistic Method, source/s_ramsey_girth.ptx:25"
    checked: original
    note: "무작위로 고른 것에 남은 흠을 뒤에 고친다는 방법을 짧은 사이클을 지우는 데 쓴다. (4)의 증명은 같은 방법을 꼭짓점을 더하는 쪽으로 쓴 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프, 이웃 집합 $\Gamma_G(v)$, 변이 없는 그래프, 완전그래프는 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, 최대 차수 $\Delta(G)$는 [[bounds-for-chromatic-number|채색수의 어림]]의 것이다. 자연로그 $\ln$은 [[natural-logarithm|자연로그]]의 것이고, 거듭제곱은 [[power-of-a-real-number]]의 것이다.

**지배집합.** $G = (V, E)$가 그래프이고 $D \subseteq V$라 하자. $D$가 $G$의 **지배집합**(dominating set)인 것은 정확히 모든 $v \in V - D$에서 $\Gamma_G(v) \cap D \ne \emptyset$일 때, 곧 $D$ 밖의 꼭짓점이 모두 $D$에 이웃을 가질 때이다.

다음이 성립한다. 아래에서 $G = (V, E)$는 그래프이고 $n = |V|$이다.

1. (판정과 큰 집합) $D \subseteq V$가 지배집합인 것은 정확히 모든 $v \in V$에서 $(\Gamma_G(v) \cup \{v\}) \cap D \ne \emptyset$일 때이다. $V$는 지배집합이고 $\emptyset$은 지배집합이 아니다. $D$가 지배집합이고 $D \subseteq D' \subseteq V$이면 $D'$도 지배집합이다.
2. (차수가 $0$인 꼭짓점, 변이 없는 그래프, 완전그래프) $\deg_G(v) = 0$인 꼭짓점 $v$는 모든 지배집합에 든다. $E = \emptyset$이면 지배집합은 $V$뿐이고, $G$가 $V$ 위의 완전그래프이면 $V$의 공집합이 아닌 부분집합이 모두 지배집합이다.
3. (작아질 수 있는 한계) $D$가 지배집합이면 $n \le |D| \cdot (\Delta(G) + 1)$이다.
4. (무작위로 고르고 채우기) $d$가 $0$ 이상인 정수이고 모든 $v \in V$에서 $\deg_G(v) \ge d$라 하자. $p$가 $0 \le p \le 1$인 실수이면
   $$
   |D| \le np + n(1 - p)^{d + 1}
   $$
   인 지배집합 $D$가 있다.
5. (차수로 쓴 어림) (4)의 $d$에 대하여
   $$
   |D| \le n \cdot \frac{1 + \ln(d + 1)}{d + 1}
   $$
   인 지배집합 $D$가 있다.
:::

:::english
Graphs, the neighbourhood $\Gamma_G(v)$, graphs without edges and complete graphs are as in the entry on graphs, the degree $\deg_G(v)$ as in the entry on degrees and the handshake lemma, and the maximum degree $\Delta(G)$ as in the entry on bounds for the chromatic number. The natural logarithm $\ln$ and powers are as in their entries.

**Dominating sets.** Let $G = (V, E)$ be a graph and $D \subseteq V$. The set $D$ is a **dominating set** of $G$ exactly when $\Gamma_G(v) \cap D \ne \emptyset$ for every $v \in V - D$, that is, when every vertex outside $D$ has a neighbour in $D$.

The following hold. Below, $G = (V, E)$ is a graph and $n = |V|$.

1. (A criterion, and larger sets) A set $D \subseteq V$ is a dominating set exactly when $(\Gamma_G(v) \cup \{v\}) \cap D \ne \emptyset$ for every $v \in V$. The set $V$ is a dominating set and $\emptyset$ is not. If $D$ is a dominating set and $D \subseteq D' \subseteq V$, then $D'$ is also a dominating set.
2. (Vertices of degree $0$, graphs without edges, complete graphs) A vertex $v$ with $\deg_G(v) = 0$ belongs to every dominating set. If $E = \emptyset$, then $V$ is the only dominating set; if $G$ is the complete graph on $V$, then every nonempty subset of $V$ is a dominating set.
3. (A limit on how small it can be) If $D$ is a dominating set, then $n \le |D| \cdot (\Delta(G) + 1)$.
4. (Choosing at random and filling in) Let $d$ be a nonnegative integer with $\deg_G(v) \ge d$ for every $v \in V$. If $p$ is a real number with $0 \le p \le 1$, then there is a dominating set $D$ with
   $$
   |D| \le np + n(1 - p)^{d + 1}.
   $$
5. (A bound in terms of the degree) For $d$ as in (4), there is a dominating set $D$ with
   $$
   |D| \le n \cdot \frac{1 + \ln(d + 1)}{d + 1}.
   $$
:::

## 직관

꼭짓점마다 자신과 이웃만 살필 수 있는 감시자를 세운다고 합시다. 모든 꼭짓점이 살펴지도록 감시자를 세운 자리의 집합이 지배집합입니다. 모두에게 세우면 물론 되고, 문제는 얼마나 적게 세울 수 있느냐입니다.

감시자 하나가 살피는 꼭짓점은 많아야 $\Delta(G) + 1$개이므로 감시자는 적어도 $n/(\Delta(G) + 1)$명 있어야 합니다. 이것이 (3)입니다. (5)는 반대쪽 어림입니다. 차수가 모두 $d$인 그래프에서는 두 어림이 $1 + \ln(d + 1)$배만큼만 다릅니다.

(4)의 방법은 두 단계입니다. 먼저 꼭짓점마다 확률 $p$로 감시자를 세웁니다. 그다음에 아직 아무도 살피지 않는 꼭짓점마다 감시자를 하나씩 더 세웁니다. $p$가 크면 첫 단계에서 많이 쓰고, $p$가 작으면 둘째 단계에서 많이 씁니다. (5)는 두 값을 알맞게 맞춘 것입니다. 무작위로 고른 집합이 처음부터 지배집합이기를 바라지 않고, 모자란 것을 채워 넣는다는 점이 이 방법의 요령입니다.

## 증명

:::idea
꼭짓점마다 독립으로 확률 $p$로 골라 $S$를 만들고, $S$에 들지도 않고 $S$에 이웃도 없는 꼭짓점을 모아 $Y$라 한다. $S \cup Y$는 늘 지배집합이다. 원소의 개수의 기댓값을 어림하면 그 이하인 지배집합이 있다.
:::

:::hint
(3)에서는 $D$ 밖의 꼭짓점이 모두 $D$의 원소의 이웃이라는 것을 쓰세요.
:::

:::hint
꼭짓점 $v$가 $Y$에 들려면 $v$와 $v$의 이웃이 모두 골라지지 않아야 합니다. 그 확률은 얼마인가요?
:::

:::hint
(5)에서는 $1 - p \le \exp(-p)$를 쓰고 $p = \ln(d + 1)/(d + 1)$로 두세요. 이 $p$가 $0$ 이상 $1$ 이하인지 먼저 확인하세요.
:::

:::proof
**(1)의 증명.** $v \in D$이면 $v \in (\Gamma_G(v) \cup \{v\}) \cap D$이다. $v \in V - D$이면 $(\Gamma_G(v) \cup \{v\}) \cap D = \Gamma_G(v) \cap D$이다. 따라서 판정이 성립한다. $V - V = \emptyset$이므로 $V$는 지배집합이다. $V \ne \emptyset$이고 $v \in V$이면 $\Gamma_G(v) \cap \emptyset = \emptyset$이므로 $\emptyset$은 지배집합이 아니다. 마지막 문장은 $(\Gamma_G(v) \cup \{v\}) \cap D \subseteq (\Gamma_G(v) \cup \{v\}) \cap D'$에서 나온다.

**(2)의 증명.** $\deg_G(v) = |\Gamma_G(v)| = 0$이면 $\Gamma_G(v) \cup \{v\} = \{v\}$이므로 (1)의 판정에 의해 $v$는 모든 지배집합에 든다. $E = \emptyset$이면 모든 꼭짓점의 차수가 $0$이므로 지배집합은 $V$뿐이다. $G$가 완전그래프이면 모든 $v$에서 $\Gamma_G(v) \cup \{v\} = V$이므로([[graph|그래프]]의 (4)의 (iii)) $D \ne \emptyset$이면 판정의 조건이 성립한다.

**(3)의 증명.** $D$가 지배집합이면 $V - D$의 꼭짓점은 모두 어떤 $u \in D$의 이웃이므로, $V$는 $u \in D$에 대한 $\Gamma_G(u) \cup \{u\}$의 합집합이다. $\Gamma_G(u) \cup \{u\}$의 원소는 $\deg_G(u) + 1 \le \Delta(G) + 1$개이다. 그러므로 $u \in D$이고 $w \in \Gamma_G(u) \cup \{u\}$인 순서쌍 $(u, w)$는 많아야 $|D| \cdot (\Delta(G) + 1)$개이고, $(u, w)$를 $w$로 보내는 함수의 상이 $V$이므로 [[image-of-finite-set|유한집합의 상]]에 의해 $n \le |D| \cdot (\Delta(G) + 1)$이다.

**(4)의 증명.** 전단사 $h : \{1, \dots, n\} \to V$를 하나 잡고, 성공 확률이 $p$인 $n$번의 베르누이 시행의 확률공간 $(\Omega, P)$를 생각한다([[product-probability-space|곱 확률공간과 베르누이 시행]]). $\Omega$는 유한집합이므로 그 위의 확률변수는 모두 기댓값이 있다([[expectation|기댓값]]의 (3)의 (iii)). $1 \le i \le n$에 대하여 $S_i = \{\sigma \in \Omega : \sigma(i) = 1\}$로 두면 $P(S_i) = p$이고 $S_1, \dots, S_n$은 서로 독립이다(곱 확률공간과 베르누이 시행의 (5)의 (iii)). $\sigma \in \Omega$에 대하여
$$
\begin{aligned}
S(\sigma) &= \{h(i) : \sigma(i) = 1\}, \\
Y(\sigma) &= \{v \in V : \\
&\quad (\Gamma_G(v) \cup \{v\}) \\
&\quad \cap S(\sigma) = \emptyset\}, \\
D(\sigma) &= S(\sigma) \cup Y(\sigma)
\end{aligned}
$$
로 두자.

$D(\sigma)$는 지배집합이다. $v \in V$라 하자. $v \in Y(\sigma)$이면 $v \in D(\sigma)$이다. $v \notin Y(\sigma)$이면 $\Gamma_G(v) \cup \{v\}$는 $S(\sigma)$와, 따라서 $D(\sigma)$와 만난다. 두 경우 모두 (1)의 판정의 조건이 성립한다.

$|S(\sigma)|$는 $\sigma \in S_i$인 $i$의 개수이므로 [[expectation-by-indicators|지시확률변수로 구하는 기댓값]]의 (1)에 의해 $\mathbb{E}(|S|) = np$이다.

$v \in V$라 하고 $K = \{i : h(i) \in \Gamma_G(v) \cup \{v\}\}$로 두자. $|K| = \deg_G(v) + 1$이다. $v \in Y(\sigma)$인 것은 정확히 모든 $i \in K$에서 $\sigma \notin S_i$일 때이다. [[mutually-independent-events|여러 사건의 독립]]의 (3)에 의해 여사건 $\Omega - S_1, \dots, \Omega - S_n$도 서로 독립이고, 각각의 확률은 $1 - p$이다([[properties-of-probability|확률의 기본 성질]]의 (2)). $K$의 원소를 증가하는 번호의 열로 늘어놓고 서로 독립의 정의를 쓰면
$$
\begin{aligned}
&P(\{\sigma : v \in Y(\sigma)\}) \\
&\quad = (1 - p)^{\deg_G(v) + 1} \le (1 - p)^{d + 1}
\end{aligned}
$$
이다. 부등호는 $k = \deg_G(v) - d \ge 0$이고 $0 \le 1 - p \le 1$이어서 $(1 - p)^k \le 1^k = 1$이기 때문이다([[power-of-a-real-number]]의 (2)의 (i), (6)의 (ii)). $v \in V$에 대하여 지시확률변수로 구하는 기댓값의 (1)을 다시 쓰면 $\mathbb{E}(|Y|) \le n(1 - p)^{d + 1}$이다.

모든 $\sigma$에서 $|D(\sigma)| \le |S(\sigma)| + |Y(\sigma)|$이므로 [[linearity-of-expectation|기댓값의 선형성]]의 (2)와 (3)의 (ii)에 의해
$$
\mathbb{E}(|D|) \le np + n(1 - p)^{d + 1}
$$
이다. [[first-moment-principle|기댓값으로 존재를 보이는 원리]]의 (1)의 (i)에 의해 $|D(\sigma)| \le \mathbb{E}(|D|)$인 $\sigma$가 있고, 그 $D(\sigma)$가 구하는 지배집합이다.

**(5)의 증명.** $p = \dfrac{\ln(d + 1)}{d + 1}$로 두자. $d + 1 \ge 1$이므로 $\ln(d + 1) \ge 0$이고, [[natural-logarithm|자연로그]]의 (6)에 의해 $\ln(d + 1) \le d < d + 1$이다. 따라서 $0 \le p < 1$이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 $x = -p$를 넣으면 $0 < 1 - p \le \exp(-p)$이고, 그 항목의 (3)과 (2)에 의해
$$
\begin{aligned}
&(1 - p)^{d + 1} \\
&\quad \le \exp(-p)^{d + 1} \\
&\quad = \exp(-(d + 1)p) \\
&\quad = \exp(-\ln(d + 1)) \\
&\quad = \frac{1}{d + 1}
\end{aligned}
$$
이다. 이것을 (4)에 넣으면
$$
|D| \le n \cdot \frac{\ln(d + 1)}{d + 1} + \frac{n}{d + 1}
$$
인 지배집합 $D$가 있다.
:::

## 예시와 반례

:::example[차수가 모두 9 이상인 꼭짓점 백 개]
$n = 100$이고 모든 차수가 $9$ 이상이면 (5)의 오른쪽은 $100 \cdot (1 + \ln 10)/10 = 33.02\ldots$이므로 원소가 $33$개 이하인 지배집합이 있습니다. 차수가 모두 정확히 $9$이면 (3)에 의해 지배집합의 원소는 적어도 $100/10 = 10$개입니다.
:::

:::example[정육면체의 꼭짓점]
$0$과 $1$로 이루어진 길이 $3$인 열 여덟 개를 꼭짓점으로 하고, 한 자리에서만 다른 두 열을 변으로 이은 그래프를 봅시다. 차수는 모두 $3$입니다. $\{000, 111\}$은 지배집합입니다. $1$이 하나인 열은 $000$의 이웃이고 $1$이 둘인 열은 $111$의 이웃이기 때문입니다. (3)에 의해 지배집합의 원소는 적어도 $8/4 = 2$개이므로 이것보다 작은 것은 없습니다. (5)가 주는 것은 $8 \cdot (1 + \ln 4)/4 = 4.77\ldots$, 곧 $4$개 이하입니다.
:::

:::example[사이클 모양의 그래프에서 어림과 참값]
꼭짓점 $1, \dots, 6$에 변 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 5\}$, $\{5, 6\}$, $\{6, 1\}$이 있으면 차수는 모두 $2$이고 $\{1, 4\}$가 지배집합입니다. (3)에 의해 원소가 $6/3 = 2$개보다 적은 것은 없습니다. (5)의 오른쪽은 $6 \cdot (1 + \ln 3)/3 = 4.19\ldots$입니다.
:::

:::counterexample[고립된 꼭짓점이 많은 그래프]
원소가 $10$개인 집합 위의 완전그래프에 차수가 $0$인 꼭짓점, 곧 고립된 꼭짓점을 $10$개 더한 그래프를 봅시다. 꼭짓점 $20$개 가운데 $10$개는 차수가 $9$입니다. $d = 9$로 두고 (5)의 식을 계산하면 $20 \cdot (1 + \ln 10)/10 = 6.60\ldots$이지만, 고립된 꼭짓점은 모두 지배집합에 들어야 하고 완전그래프 쪽에도 하나가 있어야 하므로 지배집합의 원소는 적어도 $11$개입니다. (5)의 $d$는 일부가 아니라 **모든** 꼭짓점의 차수보다 크지 않아야 합니다. 이 그래프에서 쓸 수 있는 $d$는 $0$뿐입니다.
:::

## 확인 질문

:::check[d 가 0 일 때]
$d = 0$이면 (5)는 무엇을 말하나요? 더 좋게 만들 수 있나요?

---

$n \cdot (1 + \ln 1)/1 = n$이므로 원소가 $n$개 이하인 지배집합이 있다는 말이고, $V$가 그렇습니다. 모든 그래프에 통하는 말로는 더 좋게 만들 수 없습니다. 변이 없는 그래프의 지배집합은 $V$뿐이기 때문입니다.
:::

:::check[이웃이 많은 꼭짓점 하나]
꼭짓점 $0$이 $1, \dots, 99$와 인접하고 다른 변이 없는 그래프에서 (5)가 주는 어림과 실제로 가장 작은 지배집합의 원소의 개수를 비교하세요.

---

$n = 100$이고 차수가 $1$인 꼭짓점이 있으므로 $d$는 $1$까지만 쓸 수 있습니다. (5)의 오른쪽은 $100 \cdot (1 + \ln 2)/2 = 84.6\ldots$입니다. 실제로는 $\{0\}$이 지배집합이어서 $1$개면 됩니다. (5)는 가장 작은 차수만 보므로 이런 그래프에서는 참값과 멀리 떨어질 수 있습니다.
:::

:::check[고르고 나서 채우지 않으면]
(4)의 증명에서 $S(\sigma)$만으로 지배집합을 얻으려면 어떤 부등식이 필요했을까요?

---

$Y(\sigma) = \emptyset$인 $\sigma$가 있어야 하므로, 이 방법으로는 $\mathbb{E}(|Y|)$의 어림 $n(1 - p)^{d + 1}$이 $1$보다 작아야 했을 것입니다. 그러려면 $p$를 더 크게 잡아야 하고 $p$는 $d$만이 아니라 $n$에 따라서도 커집니다. 채우는 단계를 두면 $Y(\sigma)$가 비어 있지 않아도 되고, (5)의 $n$ 앞의 인수가 $d$로만 정해집니다.
:::
