---
title: 하우스도르프 거리
title_en: Hausdorff Distance
aliases: [하우스도르프 거리, 콤팩트 집합 사이의 거리, 콤팩트 집합의 공간, Hausdorff distance, Hausdorff metric, hyperspace of compact sets]
kind: definition
field: topology
msc: ["54B20", "54E35"]
level: undergrad
summary: 거리공간의 공집합이 아닌 두 콤팩트 집합 사이의 하우스도르프 거리를 한 집합의 점에서 다른 집합까지의 거리의 최댓값으로 정하고, 이것이 거리라는 것과 합집합, 립시츠 사상, 지름과의 관계를 증명한다.
requires: [metric-space, topology-examples, compact-space, distance-to-a-set, lipschitz-map, diameter, extreme-value-theorem-for-compact-spaces, continuity-in-metric-spaces, continuous-image-of-compact, compact-metric-closed-and-bounded]
sources:
  - ref: barnsley-vince-chaos-game
    loc: "2절, 하우스도르프 거리의 정의 (p.4), Lemma 1 의 증명 마지막 줄 (p.5)"
    checked: original
    note: "출처는 집합의 열린 r-근방으로 정의한다. 곧 두 콤팩트 집합이 서로 상대의 r-근방에 들게 하는 양수 r 전체의 하한을 거리로 삼는다. 이 항목은 점과 집합 사이의 거리의 최댓값으로 정의한다. 두 값은 같다. 실수 r > 0 이 이 항목의 거리보다 크면 두 집합은 서로 상대의 열린 r-근방에 들고, 그 근방에 들면 (1)에 의해 이 항목의 거리는 r 이하이다. 출처는 이것이 거리라는 사실의 증명을 적지 않는다. Lemma 1 의 증명은 사상마다의 상의 합집합 사이의 거리가 상마다의 거리의 최댓값 이하라는 것을 쓰고, 이것은 (3)과 같은 꼴이다. (2)–(7)의 증명은 이 사이트의 도구로 썼다."
  - ref: lesniak-snigireva-strobin-ifs-manual
    loc: "Lemma 2.17 의 증명 (p.7), 9.3절의 하우스도르프 거리와 Proposition 9.1, Theorem 9.2 (a) (p.38)"
    checked: original
    note: "9.3절은 한 집합의 점에서 다른 집합까지의 거리의 상한 둘 가운데 큰 것으로 정의한다. 콤팩트 집합에서는 상한이 최댓값이므로 이 항목의 정의와 같다. Proposition 9.1 은 그 값이 열린 r-근방으로 정한 하한과 같다는 것을, Theorem 9.2 (a)는 (2)를 증명 없이 적는다. Lemma 2.17 의 증명은 (4)와 같은 어림을 립시츠 사상보다 넓은 사상에서 하고, 유한 개의 합집합에 관한 (3)은 알려진 성질로 쓴다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
거리공간은 [[metric-space]]의 것이고 거리공간에는 거리위상([[topology-examples]]의 (4))을 준다. 콤팩트 부분집합은 [[compact-space]]의 것이고, 점과 집합 사이의 거리 $\operatorname{dist}(x, A)$는 [[distance-to-a-set]], 립시츠 사상은 [[lipschitz-map]], 지름 $\operatorname{diam}$은 [[diameter]]의 것이다. 아래에서 $(X, d)$는 거리공간이다.

**콤팩트 집합의 공간.** $X$의 공집합이 아닌 콤팩트 부분집합 전체의 집합을 $\mathscr{K}(X)$로 쓴다. $X = \emptyset$이면 $\mathscr{K}(X) = \emptyset$이다.

**하우스도르프 거리.** $A, B \in \mathscr{K}(X)$라 하자. $\operatorname{dist}(x, B)$는 $x$에 대하여 연속이고 $A$는 공집합이 아닌 콤팩트 집합이므로 $A$ 위에서 최댓값을 갖고, $A$와 $B$를 바꾸어도 그렇다. 그래서
$$
\begin{aligned}
\operatorname{hdist}(A, B) = \max\bigl\{&\max_{a \in A} \operatorname{dist}(a, B), \\
&\max_{b \in B} \operatorname{dist}(b, A)\bigr\}
\end{aligned}
$$
로 정하고, 이것을 $A$와 $B$ 사이의 **하우스도르프 거리**(Hausdorff distance)라 한다.

다음이 성립한다. 아래에서 $A$, $B$는 $\mathscr{K}(X)$의 원소이다.

1. (점으로 읽기) $x \in X$이면 $d(x, b) = \operatorname{dist}(x, B)$인 $b \in B$가 있다. 따라서 $0$ 이상인 실수 $r$에 대하여 $\operatorname{hdist}(A, B) \le r$인 것은 정확히 다음 두 조건이 모두 성립할 때이다.
   - (i) 모든 $a \in A$에 대하여 $d(a, b) \le r$인 $b \in B$가 있다.
   - (ii) 모든 $b \in B$에 대하여 $d(a, b) \le r$인 $a \in A$가 있다.
2. (거리) $\operatorname{hdist}$는 $\mathscr{K}(X)$ 위의 거리이다.
3. (유한 개의 합집합) $N$이 자연수이고 $A_1, \dots, A_N$과 $B_1, \dots, B_N$이 $\mathscr{K}(X)$의 원소이면 두 합집합도 $\mathscr{K}(X)$의 원소이고
   $$
   \begin{aligned}
   &\operatorname{hdist}(A_1 \cup \dots \cup A_N, \\
   &\qquad\quad B_1 \cup \dots \cup B_N) \\
   &\quad \le \max_{1 \le i \le N} \operatorname{hdist}(A_i, B_i)
   \end{aligned}
   $$
   이다.
4. (립시츠 사상의 상) $(Y, d_Y)$가 거리공간이고 $f : X \to Y$가 $L$-립시츠이면 $f(A)$, $f(B)$는 $\mathscr{K}(Y)$의 원소이고 $\operatorname{hdist}(f(A), f(B)) \le L \operatorname{hdist}(A, B)$이다.
5. (한 점 집합) $x, y \in X$이면 $\operatorname{hdist}(\{x\}, \{y\}) = d(x, y)$이다.
6. (거리함수의 차이) 모든 $x \in X$에서 $\lvert \operatorname{dist}(x, A) - \operatorname{dist}(x, B) \rvert \le \operatorname{hdist}(A, B)$이고, 등호가 성립하는 $x \in A \cup B$가 있다.
7. (지름) $\lvert \operatorname{diam} A - \operatorname{diam} B \rvert \le 2 \operatorname{hdist}(A, B)$이다.
:::

:::english
Metric spaces are as in the entry on metric spaces, and they carry the metric topology. Compact subsets, the distance $\operatorname{dist}(x, A)$ from a point to a set, Lipschitz maps and the diameter $\operatorname{diam}$ are as in their entries. Below, $(X, d)$ is a metric space.

**The space of compact sets.** The set of all nonempty compact subsets of $X$ is written $\mathscr{K}(X)$. If $X = \emptyset$, then $\mathscr{K}(X) = \emptyset$.

**Hausdorff distance.** Let $A, B \in \mathscr{K}(X)$. Since $\operatorname{dist}(x, B)$ is continuous in $x$ and $A$ is a nonempty compact set, it attains a maximum on $A$, and the same holds with $A$ and $B$ interchanged. We put
$$
\begin{aligned}
\operatorname{hdist}(A, B) = \max\bigl\{&\max_{a \in A} \operatorname{dist}(a, B), \\
&\max_{b \in B} \operatorname{dist}(b, A)\bigr\}
\end{aligned}
$$
and call this the **Hausdorff distance** between $A$ and $B$.

The following hold. Below, $A$ and $B$ are elements of $\mathscr{K}(X)$.

1. (Reading it through points) If $x \in X$, there is $b \in B$ with $d(x, b) = \operatorname{dist}(x, B)$. Hence, for a real number $r \ge 0$, $\operatorname{hdist}(A, B) \le r$ exactly when both of the following hold.
   - (i) For every $a \in A$ there is $b \in B$ with $d(a, b) \le r$.
   - (ii) For every $b \in B$ there is $a \in A$ with $d(a, b) \le r$.
2. (A metric) $\operatorname{hdist}$ is a metric on $\mathscr{K}(X)$.
3. (Finite unions) If $N$ is a natural number and $A_1, \dots, A_N$ and $B_1, \dots, B_N$ are elements of $\mathscr{K}(X)$, then both unions are elements of $\mathscr{K}(X)$ and
   $$
   \begin{aligned}
   &\operatorname{hdist}(A_1 \cup \dots \cup A_N, \\
   &\qquad\quad B_1 \cup \dots \cup B_N) \\
   &\quad \le \max_{1 \le i \le N} \operatorname{hdist}(A_i, B_i).
   \end{aligned}
   $$
4. (Images under Lipschitz maps) If $(Y, d_Y)$ is a metric space and $f : X \to Y$ is $L$-Lipschitz, then $f(A)$ and $f(B)$ are elements of $\mathscr{K}(Y)$ and $\operatorname{hdist}(f(A), f(B)) \le L \operatorname{hdist}(A, B)$.
5. (Single points) If $x, y \in X$, then $\operatorname{hdist}(\{x\}, \{y\}) = d(x, y)$.
6. (Difference of distance functions) $\lvert \operatorname{dist}(x, A) - \operatorname{dist}(x, B) \rvert \le \operatorname{hdist}(A, B)$ for every $x \in X$, and equality holds for some $x \in A \cup B$.
7. (Diameters) $\lvert \operatorname{diam} A - \operatorname{diam} B \rvert \le 2 \operatorname{hdist}(A, B)$.
:::

## 직관

두 집합이 "거의 같은 그림"이라는 말을 수로 옮긴 것이 하우스도르프 거리입니다. 거리가 $r$ 이하라는 것은 $A$의 어느 점에서 출발해도 $r$만큼만 가면 $B$의 점에 닿고, $B$의 어느 점에서 출발해도 $r$만큼만 가면 $A$의 점에 닿는다는 뜻입니다((1)). 점 하나하나가 상대편에 가까운 짝을 갖되, 짝이 하나뿐일 필요는 없습니다.

두 방향이 모두 필요합니다. $A$가 $B$의 일부이면 $A$의 점은 모두 $B$ 위에 있지만, $B$에는 $A$에서 먼 점이 있을 수 있습니다. 두 최댓값 가운데 큰 것을 쓰므로 어느 쪽이 남아도 거리에 잡힙니다. 두 집합의 가장 가까운 점 사이의 거리와는 전혀 다릅니다. 그 수는 두 집합이 한 점에서 만나기만 해도 $0$입니다.

콤팩트라는 조건은 두 군데에 쓰입니다. 유계이므로 최댓값이 유한하고, 닫혀 있으므로 거리가 $0$이면 두 집합이 같습니다. 콤팩트하지 않은 집합까지 넣으면 거리가 $0$이면서 서로 다른 집합이 생기는 예를 아래 반례에서 봅니다.

## 성질의 증명

:::proof
**최댓값이 있다는 것.** [[distance-to-a-set]]의 (3)에 의해 $x$를 $\operatorname{dist}(x, B)$로 보내는 함수는 연속이고, $A$로 제한해도 연속이다. $A$는 공집합이 아닌 콤팩트 공간이므로 [[extreme-value-theorem-for-compact-spaces|콤팩트 공간의 최대·최소]]의 (2)에 의해 최댓값이 있다.

**1의 증명.** $x \in X$라 하자. $b$를 $d(x, b)$로 보내는 $B$ 위의 함수는 [[continuity-in-metric-spaces]]의 (3)에 의해 연속이므로 최솟값을 갖는 점 $b \in B$가 있고, 최솟값은 하한 $\operatorname{dist}(x, B)$와 같다. 따라서 $a \in A$에 대하여 $\operatorname{dist}(a, B) \le r$인 것은 정확히 $d(a, b) \le r$인 $b \in B$가 있을 때이다. $b \in B$에서도 마찬가지이다. $\operatorname{hdist}(A, B) \le r$인 것은 정확히 두 최댓값이 $r$ 이하일 때, 곧 모든 $a \in A$에서 $\operatorname{dist}(a, B) \le r$이고 모든 $b \in B$에서 $\operatorname{dist}(b, A) \le r$일 때이므로 결론을 얻는다.

**2의 증명.** 정의에서 $\operatorname{hdist}(A, B) \ge 0$이고 $\operatorname{hdist}(A, B) = \operatorname{hdist}(B, A)$이다. $a \in A$이면 $\operatorname{dist}(a, A) = 0$이므로 $\operatorname{hdist}(A, A) = 0$이다. 거꾸로 $\operatorname{hdist}(A, B) = 0$이라 하자. (1)을 $r = 0$에 쓰면 $a \in A$마다 $d(a, b) = 0$, 곧 $a = b$인 $b \in B$가 있으므로 $A \subseteq B$이다. 마찬가지로 $B \subseteq A$이므로 $A = B$이다.

$A, B, C \in \mathscr{K}(X)$이고 $r = \operatorname{hdist}(A, B)$, $s = \operatorname{hdist}(B, C)$라 하자. $a \in A$이면 (1)에 의해 $d(a, b) \le r$인 $b \in B$와 $d(b, e) \le s$인 $e \in C$가 있고 $d(a, e) \le r + s$이다. $e \in C$에서 출발해도 같은 방법으로 $d(a, e) \le r + s$인 $a \in A$를 얻는다. (1)에 의해 $\operatorname{hdist}(A, C) \le r + s$이다.

**3의 증명.** 콤팩트 집합 유한 개의 합집합은 [[compact-space]]의 (6)에 의해 콤팩트이고 공집합이 아니다. $r = \max_{1 \le i \le N} \operatorname{hdist}(A_i, B_i)$라 하자. $a \in A_1 \cup \dots \cup A_N$이면 $a \in A_i$인 $i$가 있고, $\operatorname{hdist}(A_i, B_i) \le r$이므로 (1)에 의해 $d(a, b) \le r$인 $b \in B_i$가 있다. 둘째 합집합의 점에서도 마찬가지이므로 (1)에 의해 결론을 얻는다.

**4의 증명.** 립시츠 사상은 [[lipschitz-map]]의 (3)에 의해 연속이므로 $f(A)$와 $f(B)$는 [[continuous-image-of-compact|콤팩트 집합의 연속 상]]의 (1)에 의해 콤팩트이고, 공집합이 아니다. $r = \operatorname{hdist}(A, B)$라 하자. $f(A)$의 점은 $a \in A$에 대하여 $f(a)$이고, (1)에 의해 $d(a, b) \le r$인 $b \in B$가 있으므로 $d_Y(f(a), f(b)) \le L r$이다. $f(B)$의 점에서도 마찬가지이므로 (1)에 의해 $\operatorname{hdist}(f(A), f(B)) \le L r$이다.

**5의 증명.** 한 점 집합은 [[compact-space]]의 (8)의 (ii)에 의해 콤팩트이다. [[distance-to-a-set]]의 (1)에 의해 $\operatorname{dist}(x, \{y\}) = d(x, y) = \operatorname{dist}(y, \{x\})$이므로 두 최댓값이 모두 $d(x, y)$이다.

**6의 증명.** $r = \operatorname{hdist}(A, B)$라 하자. $x \in X$이고 $b \in B$가 (1)의 $d(x, b) = \operatorname{dist}(x, B)$인 점이라 하자. (1)에 의해 $d(a, b) \le r$인 $a \in A$가 있으므로
$$
\begin{aligned}
\operatorname{dist}(x, A) &\le d(x, a) \\
&\le d(x, b) + d(b, a) \\
&\le \operatorname{dist}(x, B) + r
\end{aligned}
$$
이다. $A$와 $B$를 바꾼 부등식과 합치면 첫 주장을 얻는다. 한편 $r$은 두 최댓값 가운데 하나이므로, $\operatorname{dist}(a, B) = r$인 $a \in A$가 있거나 $\operatorname{dist}(b, A) = r$인 $b \in B$가 있다. 앞의 경우 $\operatorname{dist}(a, A) = 0$이므로 $x = a$에서 등호가 성립하고, 뒤의 경우 $x = b$에서 등호가 성립한다.

**7의 증명.** 콤팩트 집합은 [[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합에 관한 정리]]의 (3)에 의해 유계이므로 지름이 정해진다. $r = \operatorname{hdist}(A, B)$라 하자. $a, a' \in A$이면 (1)에 의해 $d(a, b) \le r$, $d(a', b') \le r$인 $b, b' \in B$가 있고
$$
\begin{aligned}
&d(a, a') \\
&\quad \le d(a, b) + d(b, b') + d(b', a') \\
&\quad \le \operatorname{diam} B + 2r
\end{aligned}
$$
이다. [[diameter]]의 (2)의 (iii)에 의해 $\operatorname{diam} A \le \operatorname{diam} B + 2r$이다. $A$와 $B$를 바꾸어도 성립하므로 결론을 얻는다.
:::

## 예시와 반례

:::example[선분과 그 양 끝점]
$X = \mathbb{R}$에 보통 거리를 주고 $A = [0, 1]$, $B = \{0, 1\}$이라 합시다. $B \subseteq A$이므로 $B$의 점에서 $A$까지의 거리는 모두 $0$입니다. $A$의 점 $a$에서 $B$까지의 거리는 $a$와 $1 - a$ 가운데 작은 것이고, $a = \frac12$에서 최댓값 $\frac12$을 가집니다. 따라서 $\operatorname{hdist}(A, B) = \frac12$입니다. 한쪽 최댓값만 보았다면 $0$이 나왔을 것입니다.

자연수 $m$에 대하여 $B_m = \left\{0, \frac1m, \frac2m, \dots, 1\right\}$로 점을 늘리면, $A$의 점에서 가장 먼 것은 이웃한 두 점의 한가운데이므로 $\operatorname{hdist}(A, B_m) = \frac{1}{2m}$입니다. 유한집합들이 선분에 얼마든지 가까워집니다.
:::

:::example[지름의 부등식에서 등호가 되는 두 집합]
$\mathbb{R}$에서 $A = \{0\}$, $B = \{-1, 1\}$이면 $\operatorname{hdist}(A, B) = 1$이고 지름은 각각 $0$과 $2$입니다. (7)의 양쪽이 모두 $2$이므로 상수 $2$를 더 줄일 수 없습니다.
:::

:::counterexample[닫혀 있지 않은 집합까지 넣을 때]
$\mathbb{R}$에서 $A = [0, 1]$, $B = \{x \in \mathbb{R} : 0 < x < 1\}$이라 합시다. $B$는 콤팩트가 아닙니다. 최댓값 대신 상한을 써서 같은 식을 만들어 보면, $B$의 폐포가 $A$이므로 $A$의 모든 점에서 $B$까지의 거리가 $0$이고, $B$의 점에서 $A$까지의 거리도 $0$입니다. 서로 다른 두 집합인데 식의 값은 $0$입니다. (2)의 증명에서 거리가 실현되는 점을 쓴 대목이 깨집니다. $0$에서 $B$까지의 거리는 $0$이지만 $d(0, b) = 0$인 $b \in B$는 없습니다.
:::

## 확인 질문

:::check[두 점으로 된 두 집합]
$\mathbb{R}$에서 $A = \{0, 10\}$, $B = \{1, 7\}$이면 $\operatorname{hdist}(A, B)$는 얼마일까요?

---

$A$의 점 $0$과 $10$에서 $B$까지의 거리는 $1$과 $3$이고, $B$의 점 $1$과 $7$에서 $A$까지의 거리도 $1$과 $3$입니다. 따라서 $\operatorname{hdist}(A, B) = 3$입니다.
:::

:::check[점 하나를 더한 집합]
$A \in \mathscr{K}(X)$이고 $p \in X$이면 $\operatorname{hdist}(A, A \cup \{p\})$는 얼마일까요?

---

$A$의 점은 모두 $A \cup \{p\}$에 속하고, $A \cup \{p\}$의 점 가운데 $A$에서 떨어져 있을 수 있는 것은 $p$뿐입니다. 따라서 답은 $\operatorname{dist}(p, A)$입니다. $p \in A$이면 $0$입니다.
:::
