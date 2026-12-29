---
title: 단순 닫힌 곡선은 평면을 나눈다
title_en: Jordan Separation Theorem
aliases: [조르당 분리 정리, 단순 닫힌 곡선의 여집합은 연결이 아니다, Jordan separation theorem]
kind: theorem
field: algebraic-topology
msc: ["54D05", "57N05", "55M25"]
level: undergrad
summary: 단순 호 위의 두 점 p, q 에 대하여 (z − p)/(z − q) 는 그 단순 호의 여집합 전체에서 연속 로그를 갖는다. 단순 닫힌 곡선을 두 점에서 두 단순 호로 나누면, 여집합이 연결일 때 두 로그가 이어 붙어 p 둘레의 작은 원 위의 감는 수와 어긋난다. 따라서 단순 닫힌 곡선의 여집합은 연결이 아니다.
requires: [arcs-do-not-separate-the-plane, simple-closed-curve, continuous-logarithm, winding-number, fundamental-group-of-circle, connected-space, open-connected-sets-are-path-connected, locally-path-connected-space, exponential-covering-of-circle, properties-of-winding-number, lifting-criterion, pasting-lemma, principal-logarithm]
proof: full
sources:
  - ref: brown-jordan-curve-theorem
    loc: "5절, Theorem 5.1 과 그 증명 (pp.6–7)"
    checked: original
    note: "출처 Theorem 5.1 은 구면 S² 의 단순 닫힌 곡선의 여집합이 연결이 아니라는 진술이다. 출처의 증명은 곡선을 두 점 a, b 에서만 만나는 두 호 A, B 로 나누고, 여집합이 경로연결이라 가정한 뒤 판 카펜 정리로 S² 에서 {a, b} 를 뺀 공간의 기본군이 자명해진다는 것을 이끌어 ℤ 와 동형이라는 사실과 어긋남을 보인다. 그때 S² 에서 A 를 뺀 공간의 닫힌 경로가 S² 에서 {a, b} 를 뺀 공간에서 영호모토픽임을 쓴다. 이 항목의 (1)은 이 사실을 (z − p)/(z − q) 의 연속 로그로 바꾼 것이고, 기본군의 판 카펜 정리 대신 두 로그의 붙이기를 쓴다."
  - ref: isabelle-hol-plane-topology
    loc: "Jordan_disconnected, Jordan_Curve.thy:516–521"
    checked: original
    note: "출처는 단순 닫힌 경로 c 의 상의 여집합이 연결이 아니라고 진술한다. 이 항목의 (3)과 같다. 출처는 이것을 조르당 곡선 정리(Jordan_curve)와 Jordan_Brouwer_separation 에서 얻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
단순 호는 [[arcs-do-not-separate-the-plane|단순 호는 평면을 나누지 않는다]], 단순 닫힌 곡선은 [[simple-closed-curve|단순 닫힌 곡선]], 연속 로그는 [[continuous-logarithm|연속 로그]], $W$는 [[winding-number|감는 수]], $\eta_1$은 [[fundamental-group-of-circle|원의 기본군]]의 것이다.

1. (단순 호의 여집합 위의 로그) $A$가 단순 호이고 $p, q \in A$이면, $z$에서의 값이 $(z - p)/(z - q)$인 함수는 $\mathbb{C} - A$ 전체에서 연속 로그를 갖는다. $p = q$여도 된다.
2. (작은 원) $p$와 $q$가 서로 다른 복소수이고 $0 < r < |p - q|$라 하자. $c = p + r\eta_1$의 상은 $\mathbb{C} - \{p, q\}$에 포함되고, $f(z) = (z - p)/(z - q)$에 대하여 $W(f \circ c, 0) = 1$이다. 따라서 $f$는 $\mathbb{C} - \{p, q\}$에서 연속 로그를 갖지 않는다.
3. (평면을 나눈다) $\mathcal{J}$가 단순 닫힌 곡선이면 $\mathbb{C} - \mathcal{J}$는 [[connected-space|연결]]이 아니다.
:::

:::english
Simple arcs, simple closed curves, continuous logarithms and winding numbers $W$ are as in their entries, and $\eta_1$ is as in the entry on the fundamental group of the circle.

1. (The logarithm on the complement of a simple arc) If $A$ is a simple arc and $p, q \in A$, then the function whose value at $z$ is $(z - p)/(z - q)$ has a continuous logarithm on all of $\mathbb{C} - A$. The case $p = q$ is allowed.
2. (A small circle) Let $p$ and $q$ be different complex numbers and let $0 < r < |p - q|$. The image of $c = p + r\eta_1$ is contained in $\mathbb{C} - \{p, q\}$, and $W(f \circ c, 0) = 1$ for $f(z) = (z - p)/(z - q)$. Hence $f$ has no continuous logarithm on $\mathbb{C} - \{p, q\}$.
3. (Separation of the plane) If $\mathcal{J}$ is a simple closed curve, then $\mathbb{C} - \mathcal{J}$ is not connected.
:::

## 직관

두 말뚝 $p$와 $q$ 사이에 울타리 $A$를 쳤다고 합시다. 울타리를 넘지 않고 산책하고 돌아오면 $p$를 도는 횟수와 $q$를 도는 횟수가 늘 같습니다. 그래서 "$p$를 바라보는 각도에서 $q$를 바라보는 각도를 뺀 것"은 산책길을 따라가도 어긋남 없이 정해집니다. 이것이 (1)의 연속 로그의 허수부입니다.

이제 $p$에서 $q$로 가는 울타리를 두 개 쳐서 고리 $\mathcal{J}$를 만듭니다. 울타리 $A$만 있을 때의 각도 차와 $B$만 있을 때의 각도 차가 따로 정해집니다. 두 울타리를 다 피한 땅이 한 덩어리라면 거기서 두 값의 차가 상수 하나여서, 말뚝 둘만 뺀 평면 전체에서 각도 차가 정해집니다. 그런데 $p$만 작게 한 바퀴 돌면 각도 차가 $2\pi$만큼 늘어나므로 그럴 수 없습니다. 따라서 땅은 두 덩어리 이상입니다.

## 증명

:::idea
(1)은 단순 호의 여집합 안의 닫힌 연속 경로가 $p$와 $q$를 같은 횟수만큼 돈다는 것과 들어올림 판정법을 씁니다. (3)은 $\mathbb{C} - \mathcal{J}$가 연결이라 하고, 두 단순 호의 여집합 위의 두 로그를 $\mathbb{C} - \{p, q\}$ 전체로 이어 붙여 (2)와의 모순을 얻습니다.
:::

:::hint
$A$는 연결이고 닫힌 연속 경로 $\delta$의 상과 만나지 않습니다. $W(\delta, p)$와 $W(\delta, q)$는 어떤 관계입니까?
:::

:::hint
$\mathcal{J} = A \cup B$일 때 $(\mathbb{C} - A) \cup (\mathbb{C} - B)$와 $(\mathbb{C} - A) \cap (\mathbb{C} - B)$는 각각 무엇입니까?
:::

:::proof
**(1).** $G = \mathbb{C} - A$는 [[arcs-do-not-separate-the-plane|단순 호는 평면을 나누지 않는다]]의 (2)에 의해 경로연결인 열린집합이고, $\mathbb{C}$가 국소 경로연결이므로([[open-connected-sets-are-path-connected|열린 연결 부분집합은 경로연결이다]]의 (4)) $G$도 [[locally-path-connected-space|국소 경로연결 공간]]의 (3)에 의해 국소 경로연결이다. $f(z) = (z - p)/(z - q)$는 $G$에서 연속이고 $0$을 값으로 갖지 않는다. $u_f$를 [[continuous-logarithm|연속 로그]]의 (1)의 함수라 하자. 그 (ii)에 의해 [[exponential-covering-of-circle|피복 사상]] $e : \mathbb{R} \to \mathbb{T}$를 통한 $u_f$의 들어올림이 있음을 보이면 된다.

점 $z_0 \in G$와 $e(y_0) = u_f(z_0)$인 실수 $y_0$을 잡는다. $\delta$가 $z_0$에서의 $G$의 닫힌 연속 경로라 하자. $f \circ \delta = (\delta - p)/(\delta - q)$이므로 [[properties-of-winding-number|감는 수의 성질]]의 (4)와 (1)에 의해
$$
W(f \circ \delta, 0) = W(\delta, p) - W(\delta, q)
$$
이다. $A$는 연결이고 $\delta$의 상과 만나지 않으며 $p, q \in A$이므로, 같은 항목의 (7)의 (ii)에 의해 오른쪽은 $0$이다. $\tilde v$가 $y_0$에서 시작하는 $u_f \circ \delta$의 들어올림이면 [[winding-number|감는 수]]의 정의에 의해 $\tilde v(1) - \tilde v(0) = W(f \circ \delta, 0) = 0$이므로, $\tilde v$는 $y_0$에서의 $\mathbb{R}$의 닫힌 연속 경로이다. $e \circ \tilde v = u_f \circ \delta$이므로 $(u_f)_*([\delta]) = e_*([\tilde v]) \in e_*(\pi_1(\mathbb{R}, y_0))$이다. $\delta$는 아무것이나 잡았으므로 [[lifting-criterion|들어올림 판정법]]의 (1)의 조건이 성립하고, $u_f$의 들어올림이 있다.

**(2).** $s \in [0, 1]$에서 $|c(s) - p| = r$이고 $0 < r < |p - q|$이므로 $c(s)$는 $p$도 $q$도 아니다. [[properties-of-winding-number|감는 수의 성질]]의 (4)와 (1)에 의해 $W(f \circ c, 0) = W(c, p) - W(c, q)$이다. 그 항목의 (5)의 (ii)에 의해 $W(c, p) = 1$이다. (1)에 의해 $W(c, q) = W(r\eta_1, q - p)$이고, $|r\eta_1(s)| = r < |q - p|$이므로 (8)에 의해 이것은 $0$이다. 따라서 $W(f \circ c, 0) = 1$이고, [[continuous-logarithm|연속 로그]]의 (7)의 (i)에 의해 $f$는 연속 로그를 갖지 않는다.

**(3).** $\mathbb{C} - \mathcal{J}$가 연결이라 하자. $\mathcal{J}$의 서로 다른 두 점 $p$, $q$를 잡고 [[simple-closed-curve|단순 닫힌 곡선]]의 (2)의 (i)에 의해 $\mathcal{J} = A \cup B$, $A \cap B = \{p, q\}$인 단순 호 $A$, $B$를 잡는다. $U = \mathbb{C} - A$와 $V = \mathbb{C} - B$는 열린집합이고
$$
\begin{aligned}
U \cup V &= \mathbb{C} - \{p, q\}, \\
U \cap V &= \mathbb{C} - \mathcal{J}
\end{aligned}
$$
이다. (1)에 의해 $f(z) = (z - p)/(z - q)$는 $U$에서 연속 로그 $g_A$를, $V$에서 연속 로그 $g_B$를 갖는다. $U \cap V$는 연결이므로 [[continuous-logarithm|연속 로그]]의 (2)에 의해 정수 $k$가 있어 $U \cap V$에서 $g_B = g_A + 2\pi i k$이다. $U$에서 $g_A$, $V$에서 $g_B - 2\pi i k$인 함수는 [[pasting-lemma|붙이기 보조정리]]의 (1)과 (2)에 의해 $\mathbb{C} - \{p, q\}$에서 연속이고, $f$의 연속 로그이다. 이것은 (2)와 어긋난다.
:::

## 예시와 반례

:::example[선분의 여집합 위의 로그]
$A$가 $-1$과 $1$을 잇는 선분이고 $p = -1$, $q = 1$이라 합시다. $z \notin A$이면 $(z + 1)/(z - 1)$은 $0$ 이하의 실수가 아닙니다. $(z + 1)/(z - 1) = -t$이고 $0 \le t$이면 $z = (t - 1)/(t + 1)$이 되어 $z$가 $A$에 들기 때문입니다. 그래서 이 함수의 연속 로그로 [[principal-logarithm|주 로그]] $\operatorname{Log}\bigl((z + 1)/(z - 1)\bigr)$을 쓸 수 있습니다.
:::

:::counterexample[단순 호 밖의 점 $q$]
(1)에서 $p$와 $q$ 가운데 하나만 $A$에 들면 결론이 깨집니다. $A$가 $0$과 $1$을 잇는 선분이고 $p = 0$, $q = 5$이면 $(z - p)/(z - q)$는 $\mathbb{C} - A$에서 정해지지도 않고, $5$를 뺀 $\mathbb{C} - (A \cup \{5\})$에서도 연속 로그가 없습니다. 반지름 $2$이고 중심이 $0$인 원은 $0$을 한 번 돌고 $5$를 돌지 않기 때문입니다.
:::

## 확인 질문

:::check[(3)의 증명을 단순 호 $\mathcal{J}$에 쓰면 어디에서 막히는가?]
$\mathcal{J}$를 두 점 $p$, $q$에서만 만나는 두 단순 호로 나누는 데서 막힙니다. 단순 호를 한 점 $x$에서 두 단순 호로 나누면 교집합이 $\{x\}$ 하나이므로 $U \cup V = \mathbb{C} - \{x\}$이고, $p$와 $q$를 둘 다 두 호에 넣을 수 없습니다.
:::

:::check[(2)에서 원의 중심을 $p$ 대신 $q$로 바꾸면 감는 수는 얼마인가?]
$-1$입니다. $c' = q + r\eta_1$이면 $W(c', p) = 0$이고 $W(c', q) = 1$이므로 $W(f \circ c', 0) = 0 - 1 = -1$입니다.
:::
