---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-guide-complex-analysis
    loc: "4.2절 (Homology versions of Cauchy), Exercise 4.2.6, p.99 — 문제 '작은 두 원과 큰 원 하나'의 1과 같은 발상(정칙함수의 두 특이점 둘레의 작은 원 위의 적분으로 큰 경로 위의 적분을 나타낸다. 출처는 감는 수가 일반 정수 k_1, k_2 인 순환에서 묻는다)"
  - ref: isabelle-hol-plane-topology
    loc: "homeomorphic_interiors, Further_Topology.thy:2375 — 문제 '내부의 점은 내부로 간다'의 1과 같은 주제(위상동형인 두 집합의 내부끼리 위상동형이라는 진술)"
added: 2026-12-29
---

:::exercise[작은 두 원과 큰 원 하나]
$a_0$이 복소수이고 $r > 0$일 때 $\gamma_{a_0,r}$는 원 경로 $\gamma_{a_0,r}(t) = a_0 + r\exp(it)$($0 \le t \le 2\pi$)이다.

1. $f : \mathbb{C} - \{0, 3\} \to \mathbb{C}$가 정칙함수이면
   $$
   \int_{\gamma_{0,5}} f = \int_{\gamma_{0,1}} f + \int_{\gamma_{3,1}} f
   $$
   임을 보여라.
2. $\boldsymbol{\Gamma} = (\gamma_{0,5},\ \gamma_{0,1}^-,\ \gamma_{3,1}^-)$에 대하여
   $$
   I = \int_{\boldsymbol{\Gamma}} \frac{1}{\zeta(\zeta - 3)(\zeta - 2i)}\,d\zeta
   $$
   를 구하라.
3. $\displaystyle\int_{\gamma_{0,5}} \frac{1}{\zeta(\zeta - 3)(\zeta - 2i)}\,d\zeta = 0$임을 보여라.
:::

:::solution
[[homology-form-of-cauchy-theorem|감는 수로 쓴 코시 정리]]의 (1)의 (ii)와 [[winding-number-as-integral|감는 수와 경로 적분]]의 (3)에 의해, $W(\gamma_{a_0,r}, w)$는 $|w - a_0| < r$이면 $1$이고 $|w - a_0| > r$이면 $0$이다.

**1.** $U = \mathbb{C} - \{0, 3\}$은 열린집합이고 $\mathbb{C} - U = \{0, 3\}$이다. 세 원 경로의 상은 $U$에 포함된다. $\boldsymbol{\Delta}_1 = (\gamma_{0,5})$, $\boldsymbol{\Delta}_2 = (\gamma_{0,1}, \gamma_{3,1})$로 두면
$$
\begin{aligned}
W(\boldsymbol{\Delta}_1, 0) &= 1, & W(\boldsymbol{\Delta}_2, 0) &= 1 + 0, \\
W(\boldsymbol{\Delta}_1, 3) &= 1, & W(\boldsymbol{\Delta}_2, 3) &= 0 + 1
\end{aligned}
$$
이다. 감는 수로 쓴 코시 정리의 (5)에 의해 두 적분이 같다.

**2.** $f(\zeta) = \dfrac{1}{\zeta(\zeta - 3)}$은 $U$ 위의 정칙함수이다. 감는 수로 쓴 코시 정리의 (2)의 (iii)에 의해 $W(\boldsymbol{\Gamma}, w) = W(\boldsymbol{\Delta}_1, w) - W(\boldsymbol{\Delta}_2, w)$이므로 $\mathbb{C} - U$의 두 점에서 $W(\boldsymbol{\Gamma}, w) = 0$이다. $|2i| = 2$이고 $|2i - 3| = \sqrt{13}$이므로 $2i$는 작은 두 원의 밖, 큰 원의 안에 있고 $W(\boldsymbol{\Gamma}, 2i) = 1 - 0 - 0 = 1$이다. (3)에 의해
$$
\begin{aligned}
I &= 2\pi i\,f(2i) = \frac{2\pi i}{2i(2i - 3)} \\
&= \frac{\pi}{-3 + 2i} = -\frac{(3 + 2i)\pi}{13}
\end{aligned}
$$
이다.

**3.** 작은 두 원 위의 적분을 (3)으로 구한다. $U_1 = \mathbb{C} - \{3, 2i\}$에서 $f_1(\zeta) = \dfrac{1}{(\zeta - 3)(\zeta - 2i)}$는 정칙이고 $W(\gamma_{0,1}, 3) = W(\gamma_{0,1}, 2i) = 0$, $W(\gamma_{0,1}, 0) = 1$이므로
$$
\begin{aligned}
&\int_{\gamma_{0,1}} \frac{1}{\zeta(\zeta - 3)(\zeta - 2i)}\,d\zeta \\
&\quad = 2\pi i\,f_1(0) = \frac{2\pi i}{6i} = \frac{\pi}{3}
\end{aligned}
$$
이다. $U_2 = \mathbb{C} - \{0, 2i\}$에서 $f_2(\zeta) = \dfrac{1}{\zeta(\zeta - 2i)}$는 정칙이고 $W(\gamma_{3,1}, 0) = W(\gamma_{3,1}, 2i) = 0$, $W(\gamma_{3,1}, 3) = 1$이므로
$$
\begin{aligned}
&\int_{\gamma_{3,1}} \frac{1}{\zeta(\zeta - 3)(\zeta - 2i)}\,d\zeta \\
&\quad = 2\pi i\,f_2(3) = \frac{2\pi i}{3(3 - 2i)} \\
&\quad = \frac{(-4 + 6i)\pi}{39}
\end{aligned}
$$
이다. $I$는 큰 원 위의 적분에서 이 두 적분을 뺀 것이므로, 큰 원 위의 적분은
$$
\begin{aligned}
&-\frac{(9 + 6i)\pi}{39} + \frac{13\pi}{39} \\
&\quad + \frac{(-4 + 6i)\pi}{39} = 0
\end{aligned}
$$
이다.
:::

:::exercise[세 영역의 단일연결]
다음 세 집합이 영역임을 보이고, 단일연결인지 판정하라.

1. $U_1 = \mathbb{C} - (A \cup B)$. 여기서 $A = \{x \in \mathbb{R} : 0 \le x\}$, $B = \{x + i : x \in \mathbb{R},\ x \le 1\}$이다.
2. $U_2 = \mathbb{D} - S$. 여기서 $S = \{x \in \mathbb{R} : 0 \le x \le \tfrac{1}{2}\}$이다.
3. $U_3 = \{z : 1 < |z| < 2\} - \{x \in \mathbb{R} : 1 < x < 2\}$.
:::

:::solution
**1.** $A$와 $B$는 닫힌집합이므로 $U_1$은 열린집합이다. 볼록집합 $\{z : 1 < \operatorname{Im} z\}$, $\{z : 0 < \operatorname{Im} z < 1\}$, $\{z : \operatorname{Im} z < 0\}$과 선분
$$
\begin{gathered}
\{2 + yi : \tfrac{1}{2} \le y \le \tfrac{3}{2}\}, \\
\{-1 + yi : -\tfrac{1}{2} \le y \le \tfrac{1}{2}\}
\end{gathered}
$$
은 모두 $U_1$에 포함되는 연결집합이다. 첫 선분은 첫째와 둘째 집합을 만나고 둘째 선분은 둘째와 셋째 집합을 만나므로, [[union-of-connected-sets|연결집합의 합집합과 폐포]]의 (2)를 되풀이해 쓰면 다섯 집합의 합집합 $E$는 연결이다. $U_1$의 나머지 점은 $x > 1$인 $x + i$이거나 $x < 0$인 실수 $x$이다. 이런 점을 품는 짧은 세로 선분은 $U_1$에 포함되고 $E$를 만나므로, $E$에 이런 선분을 모두 더한 $U_1$도 연결이다(그런 점 하나씩마다 $E$와 그 선분의 합집합은 연결이고, 이 집합들은 모두 $E$를 포함하므로 같은 항목의 (1)을 쓴다). 따라서 $U_1$은 영역이다.

$\mathbb{C} - U_1 = A \cup B$이고 $A$와 $B$는 서로소인 닫힌집합이며 각각 연결이고 유계가 아니다. $A \cup B$의 성분은 $A$와 $B$이다. 유계인 성분이 없으므로 [[complement-criterion-for-simple-connectedness|여집합으로 하는 단일연결의 판정]]의 (1)에 의해 $U_1$은 단일연결이다.

**2.** $\mathbb{T}$는 단순 닫힌 곡선이고 $\mathbb{D} = \operatorname{ins}(\mathbb{T})$는 $\mathbb{C} - \mathbb{T}$의 성분이다. $S$는 단순 호이고 $\mathbb{D}$에 포함되며 끝점 $0$, $\tfrac{1}{2}$은 $\mathbb{T}$에 들지 않는다. [[adding-an-arc-to-a-plane-set|호를 더할 때의 성분의 개수]]의 (2)에 의해 $\mathbb{D} - S$는 연결이다. $\mathbb{D}$는 열린집합이고 $S$는 닫힌집합이므로 $U_2$는 열린집합이고, 따라서 영역이다.

$P = S$, $Q = \{z : 1 \le |z|\}$는 서로소인 닫힌집합이고 $\mathbb{C} - U_2 = P \cup Q$이며 $P$는 공집합이 아니고 유계이다. 판정의 (2)에 의해 $U_2$는 단일연결이 아니다.

**3.** $\mathcal{J} = \{z : |z| = 2\}$, $\mathcal{J}' = \mathbb{T}$로 두면 [[theta-curve|θ-곡선 보조정리]]의 (4)에 의해 $\{z : 1 < |z| < 2\} = \operatorname{ins}(\mathcal{J}) \cap \operatorname{outs}(\mathcal{J}')$은 $\mathbb{C} - (\mathcal{J} \cup \mathcal{J}')$의 성분이다. $A' = \{x \in \mathbb{R} : 1 \le x \le 2\}$는 끝점이 $1$, $2$인 단순 호이고 양 끝을 뺀 호가 이 성분에 포함된다. $K_1 = \mathcal{J}'$, $K_2 = \mathcal{J}$는 서로소인 콤팩트 집합이고 $1 \notin K_2$, $2 \notin K_1$이므로, 호를 더할 때의 성분의 개수의 (2)에 의해 $U_3 = \{z : 1 < |z| < 2\} - A'$은 연결이다. 열린집합에서 닫힌집합 $A'$을 뺀 것이므로 열린집합이고, 따라서 영역이다.

$U_3$은 유계이고
$$
\begin{aligned}
\mathbb{C} - U_3 = {}&C(0, 1) \cup A' \\
&\cup \{z : 2 \le |z|\}
\end{aligned}
$$
이다. 세 집합은 모두 연결이다. 가운데 것은 구간의 상이고, 마지막 것은 $\operatorname{outs}(\mathcal{J})$의 폐포이다([[jordan-curve-theorem|조르당 곡선 정리]]의 (3)). $A'$은 $1$에서 $C(0, 1)$을, $2$에서 마지막 집합을 만나므로 합집합은 연결이다. 판정의 (3)에 의해 $U_3$은 단일연결이다.
:::

:::exercise[꺾인 호가 나눈 원판]
$C = \{x + yi : -1 \le x \le 1,\ y = \tfrac{1}{2}(1 - |x|)\}$라 하고, $A$와 $B$를 각각 허수부가 $0$ 이상인 $\mathbb{T}$의 점 전체와 $0$ 이하인 $\mathbb{T}$의 점 전체라 하자. $\mathcal{J}_1 = A \cup C$, $\mathcal{J}_2 = B \cup C$로 둔다.

1. $C$는 끝점이 $-1$, $1$인 단순 호이고 $C - \{-1, 1\} \subseteq \mathbb{D}$임을 보여라.
2. $0$, $\tfrac{1}{4}i$, $\tfrac{3}{4}i$가 각각 $\operatorname{ins}(\mathcal{J}_1)$과 $\operatorname{ins}(\mathcal{J}_2)$ 가운데 어디에 드는지 정하라.
3. $\operatorname{ins}(\mathcal{J}_2) = \{x + yi \in \mathbb{D} : y < \tfrac{1}{2}(1 - |x|)\}$임을 보여라.
:::

:::solution
**1.** $x \in [-1, 1]$에서의 값이 $x + \tfrac{1}{2}(1 - |x|)i$인 함수는 연속이고 실수부가 $x$이므로 단사이다. $x = 2s - 1$로 $[0, 1]$에 옮기면 $C$의 매개화가 되고 끝점은 $-1$과 $1$이다. $|x| < 1$이면 $0 < 1 - |x| \le 1$이므로
$$
\begin{aligned}
&x^2 + \tfrac{1}{4}(1 - |x|)^2 \\
&\quad \le |x| + \tfrac{1}{4}(1 - |x|) \\
&\quad < |x| + (1 - |x|) = 1
\end{aligned}
$$
이다. 따라서 $C - \{-1, 1\} \subseteq \mathbb{D} = \operatorname{ins}(\mathbb{T})$이다.

$A$와 $B$는 끝점이 $-1$, $1$인 단순 호이고 $A \cup B = \mathbb{T}$, $A \cap B = \{-1, 1\}$이다. 따라서 [[theta-curve|θ-곡선 보조정리]]를 $\mathcal{J} = \mathbb{T}$와 이 $A$, $B$, $C$에 쓸 수 있다. $\mathcal{J}_1$과 $\mathcal{J}_2$는 단순 닫힌 곡선이고, 그 (2)에 의해 $\mathbb{D}$는 서로소인 세 집합 $\operatorname{ins}(\mathcal{J}_1)$, $\operatorname{ins}(\mathcal{J}_2)$, $C - \{-1, 1\}$의 합집합이다.

**2.** 실수부가 $0$인 점은 $A$에는 $i$, $B$에는 $-i$, $C$에는 $\tfrac{1}{2}i$ 하나씩이다. 세 점은 $\mathbb{D}$에 들고 $C$에 들지 않으므로, 두 안쪽 가운데 정확히 하나에 든다.

$\{yi : y < \tfrac{1}{2}\}$은 연결이고 유계가 아니며 $\mathcal{J}_1 = A \cup C$와 만나지 않는다. [[jordan-curve-theorem|조르당 곡선 정리]]의 (4)에 의해 이 집합은 $\operatorname{outs}(\mathcal{J}_1)$에 포함된다. 따라서 $0$과 $\tfrac{1}{4}i$는 $\operatorname{ins}(\mathcal{J}_1)$에 들지 않고 $\operatorname{ins}(\mathcal{J}_2)$에 든다.

$\{yi : \tfrac{1}{2} < y\}$는 연결이고 유계가 아니며 $\mathcal{J}_2 = B \cup C$와 만나지 않으므로 $\operatorname{outs}(\mathcal{J}_2)$에 포함된다. 따라서 $\tfrac{3}{4}i \in \operatorname{ins}(\mathcal{J}_1)$이다.

**3.** 연속함수 $q(x + yi) = y - \tfrac{1}{2}(1 - |x|)$를 써서
$$
\begin{aligned}
E_- &= \{z \in \mathbb{D} : q(z) < 0\}, \\
E_+ &= \{z \in \mathbb{D} : 0 < q(z)\}
\end{aligned}
$$
로 두면, 두 집합은 서로소인 열린집합이고 $\mathbb{D} - C = E_- \cup E_+$이다. $\operatorname{ins}(\mathcal{J}_1)$과 $\operatorname{ins}(\mathcal{J}_2)$는 연결이고 $\mathbb{D} - C$에 포함되므로 [[connected-space|연결공간]]의 (4)의 (i)에 의해 각각 $E_-$나 $E_+$에 포함된다. $\tfrac{1}{4}i \in E_-$이고 $\tfrac{3}{4}i \in E_+$이므로 2에 의해 $\operatorname{ins}(\mathcal{J}_2) \subseteq E_-$이고 $\operatorname{ins}(\mathcal{J}_1) \subseteq E_+$이다. 두 안쪽의 합집합이 $\mathbb{D} - C = E_- \cup E_+$이고 $E_-$와 $E_+$는 서로소이므로 $\operatorname{ins}(\mathcal{J}_2) = E_-$이다.
:::

:::exercise[곡선 여러 개가 나누는 성분의 개수]
1. $K$가 $\mathbb{C}$의 콤팩트 부분집합이고 $\mathbb{C} - K$의 성분의 개수가 자연수 $N$이라 하자. $\mathcal{J}$가 단순 닫힌 곡선이고 $K \cap \mathcal{J}$의 원소가 많아야 하나이면, $\mathbb{C} - (K \cup \mathcal{J})$의 성분의 개수는 $N + 1$임을 보여라.
2. $n \ge 0$이고 단순 닫힌 곡선 $\mathcal{J}_1, \dots, \mathcal{J}_n$이 둘씩 서로소이면 $\mathbb{C} - (\mathcal{J}_1 \cup \cdots \cup \mathcal{J}_n)$의 성분의 개수는 $n + 1$임을 보여라.
3. $K = \mathbb{T}$이고 $\mathcal{J} = \{z : |z - 1| = 1\}$일 때 $\mathbb{C} - (K \cup \mathcal{J})$의 성분의 개수를 구하라.
:::

:::solution
**1.** $K \cap \mathcal{J}$의 원소가 하나이면 그것을 $p$로, 공집합이면 $\mathcal{J}$의 아무 점을 $p$로 하고, $\mathcal{J}$에서 $p$와 다른 점 $q$를 잡는다. 어느 경우에나 $\mathcal{J} - \{p\}$는 $K$와 만나지 않는다. [[simple-closed-curve|단순 닫힌 곡선]]의 (2)의 (i)에 의해 끝점이 $p$, $q$이고 $\mathcal{J} = A \cup B$, $A \cap B = \{p, q\}$인 단순 호 $A$, $B$가 있다.

먼저 $B$를 더한다. $B - \{p, q\}$는 $K$와 만나지 않고 $q \notin K$이므로, [[adding-an-arc-to-a-plane-set|호를 더할 때의 성분의 개수]]의 (2)의 마지막 문장과 (5)에 의해 $\mathbb{C} - (K \cup B)$의 성분의 개수는 $N$이다.

다음에 $K' = K \cup B$에 $A$를 더한다. $A - \{p, q\}$는 $K$와도 $B$와도 만나지 않고, 끝점이 $p$, $q$인 단순 호 $B$가 $K'$에 포함된다. 같은 항목의 (4)와 (5)에 의해 $\mathbb{C} - (K' \cup A)$의 성분의 개수는 $N + 1$이다. $K' \cup A = K \cup \mathcal{J}$이다.

**2.** $n$에 대한 귀납으로 보인다. $n = 0$이면 $\mathbb{C} - \emptyset = \mathbb{C}$의 성분은 하나이다. $n$에서 성립하고 $\mathcal{J}_1, \dots, \mathcal{J}_{n+1}$이 둘씩 서로소이면, $K = \mathcal{J}_1 \cup \cdots \cup \mathcal{J}_n$은 콤팩트이고 $K \cap \mathcal{J}_{n+1} = \emptyset$이므로 1에 의해 성분의 개수는 $(n + 1) + 1$이다.

**3.** $|z| = 1$이고 $|z - 1| = 1$이면 $1 = |z|^2 - 2\operatorname{Re} z + 1 = 2 - 2\operatorname{Re} z$이므로 $\operatorname{Re} z = \tfrac{1}{2}$이고 $\operatorname{Im} z = \pm\tfrac{\sqrt{3}}{2}$이다. 따라서 $K \cap \mathcal{J}$는 두 점 $p$, $q$이고 1을 쓸 수 없다.

$\mathcal{J}$를 1에서처럼 끝점이 $p$, $q$인 단순 호 $A_1$, $A_2$로 나눈다. $A_1 - \{p, q\}$는 $K$와 만나지 않는다. $K = \mathbb{T}$도 단순 닫힌 곡선이므로 끝점이 $p$, $q$이고 $K$에 포함되는 단순 호가 있다. 호를 더할 때의 성분의 개수의 (5)에 의해 $\mathbb{C} - (K \cup A_1)$의 성분은 $2 + 1 = 3$개이다. $A_2 - \{p, q\}$도 $K \cup A_1$과 만나지 않고 끝점이 $p$, $q$이고 $K \cup A_1$에 포함되는 단순 호가 있으므로, $\mathbb{C} - (K \cup \mathcal{J})$의 성분은 $4$개이다. 공통점이 둘이면 성분이 둘 늘어난다.
:::

:::exercise[내부의 점은 내부로 간다]
$E, E' \subseteq \mathbb{C}$이고 $h : E \to E'$이 위상동형사상이라 하자. $\operatorname{Int}$는 $\mathbb{C}$에서의 내부이다.

1. $h(\operatorname{Int} E) = \operatorname{Int} E'$임을 보여라.
2. $H = \{z : 0 \le \operatorname{Im} z\}$는 $\mathbb{C}$와 위상동형이 아니고, $H$에서 $H$로의 위상동형사상은 실수인 복소수 전체를 그 자신으로 옮김을 보여라.
3. $\mathbb{D} \cup \{1\}$과 $\mathbb{D} \cup \{1, -1\}$은 위상동형이 아님을 보여라.
:::

:::solution
**1.** $\operatorname{Int} E$는 $\mathbb{C}$의 열린집합이고 $h$를 $\operatorname{Int} E$에서 $\mathbb{C}$로의 함수로 본 것은 연속이고 단사이다. [[invariance-of-domain-in-the-plane|평면에서의 영역의 불변성]]의 (2)에 의해 $h(\operatorname{Int} E)$는 $\mathbb{C}$의 열린집합이다. 이것은 $E'$에 포함되므로 $h(\operatorname{Int} E) \subseteq \operatorname{Int} E'$이다. $h^{-1} : E' \to E$에 같은 것을 쓰면 $h^{-1}(\operatorname{Int} E') \subseteq \operatorname{Int} E$, 곧 $\operatorname{Int} E' \subseteq h(\operatorname{Int} E)$이다.

**2.** $\operatorname{Int} H = \{z : 0 < \operatorname{Im} z\}$이다. 이 집합은 열린집합이고, $x$가 실수이면 모든 $r > 0$에서 $x - \tfrac{r}{2}i \in B(x, r) - H$이므로 $x \notin \operatorname{Int} H$이기 때문이다. $h : H \to \mathbb{C}$가 위상동형사상이면 1에 의해 $h(\operatorname{Int} H) = \operatorname{Int} \mathbb{C} = \mathbb{C} = h(H)$이고, $h$는 단사이므로 $\operatorname{Int} H = H$가 되어 모순이다.

$h : H \to H$가 위상동형사상이면 1에 의해 $h(\operatorname{Int} H) = \operatorname{Int} H$이고, $h$는 전단사이므로 $h(H - \operatorname{Int} H) = H - \operatorname{Int} H$이다. $H - \operatorname{Int} H$는 실수인 복소수 전체이다.

**3.** $E = \mathbb{D} \cup \{1\}$, $E' = \mathbb{D} \cup \{1, -1\}$이라 하자. $\mathbb{D}$는 열린집합이고, 모든 $r > 0$에서 $1 + \tfrac{r}{2}$와 $-1 - \tfrac{r}{2}$는 두 집합에 들지 않으므로 $\operatorname{Int} E = \operatorname{Int} E' = \mathbb{D}$이다. 위상동형사상 $h : E \to E'$이 있으면 1에 의해 $h(E - \mathbb{D}) = E' - \mathbb{D}$이고, 원소가 하나인 집합 $\{1\}$이 원소가 둘인 집합 $\{1, -1\}$로 전단사로 옮겨진다. 모순이다.
:::

:::exercise[멀리 있는 점이 멀리 가는 단사 연속함수]
$f : \mathbb{C} \to \mathbb{C}$가 연속이고 단사이며, 모든 실수 $M > 0$에 대하여 실수 $R > 0$이 있어 $|z| > R$인 모든 $z$에서 $|f(z)| > M$이라 하자.

1. $f$는 위상동형사상 $\mathbb{C} \to \mathbb{C}$임을 보여라.
2. 멀리 있는 점에 관한 가정을 뺄 수 없음을 $f(z) = \dfrac{z}{1 + |z|}$로 보여라.
:::

:::solution
**1.** [[invariance-of-domain-in-the-plane|평면에서의 영역의 불변성]]의 (2)에 의해 $f(\mathbb{C})$는 열린집합이고 $f$는 $\mathbb{C}$에서 $f(\mathbb{C})$로의 위상동형사상이다. $f(\mathbb{C}) = \mathbb{C}$임을 보이면 된다.

$f(\mathbb{C})$가 닫힌집합임을 보인다. $w \in \mathbb{C} - f(\mathbb{C})$라 하자. 가정을 $M = |w| + 1$에 쓰면, $|z| > R$인 모든 $z$에서 $|f(z)| > |w| + 1$인 $R > 0$이 있다. $f(C(0, R))$는 콤팩트이므로 닫힌집합이고 $w$를 품지 않는다. 따라서 $0 < r \le 1$이고 $B(w, r) \cap f(C(0, R)) = \emptyset$인 $r$가 있다. $|z| > R$이면 $|f(z) - w| \ge |f(z)| - |w| > 1 \ge r$이므로 $f(z) \notin B(w, r)$이다. 그러므로 $B(w, r) \cap f(\mathbb{C}) = \emptyset$이다. 곧 $\mathbb{C} - f(\mathbb{C})$는 열린집합이다.

$f(\mathbb{C})$는 공집합이 아니고 열린집합이면서 닫힌집합이며 $\mathbb{C}$는 연결이므로, [[connected-space|연결공간]]의 (1)에 의해 $f(\mathbb{C}) = \mathbb{C}$이다.

**2.** $f$는 연속이다. $|f(z)| = \dfrac{|z|}{1 + |z|} < 1$이므로 $M = 1$에 대한 $R$가 없고 $f$는 전사가 아니다. $f$는 단사이다. $w = f(z)$이면 $1 - |w| = \dfrac{1}{1 + |z|}$이므로 $z = \dfrac{w}{1 - |w|}$이고, $z$가 $w$로 정해지기 때문이다. 거꾸로 $|w| < 1$이면 이 $z$에서 $f(z) = w$이므로 $f(\mathbb{C}) = \mathbb{D}$이다. $f$는 $\mathbb{C}$에서 $\mathbb{D}$로의 위상동형사상이지만 $\mathbb{C}$에서 $\mathbb{C}$로의 위상동형사상이 아니다.
:::

:::exercise[원에서 단사인 함수가 원판을 옮기는 곳]
$f : C(0, 1) \to \mathbb{C}$가 연속이고 $f$를 $\mathbb{T}$로 제한한 것이 단사라 하자. $\mathbb{D}$에서는 단사가 아니어도 된다. $\mathcal{J} = f(\mathbb{T})$로 둔다.

1. $\operatorname{ins}(\mathcal{J}) \subseteq f(\mathbb{D})$임을 보여라.
2. $f(\mathbb{D}) \subseteq \operatorname{ins}(\mathcal{J})$는 성립하지 않을 수 있음을 $f(z) = z + 3(1 - |z|)$로 보여라.
3. $f$가 $C(0, 1)$에서 단사이면 1에서 등호가 성립함을 보여라. 거꾸로 등호가 성립하면 $f$가 $C(0, 1)$에서 단사인가?
:::

:::solution
$\mathcal{J}$는 단순 닫힌 곡선이고 $\gamma = f \circ e_0$은 그 매개화이다([[simple-closed-curve|단순 닫힌 곡선]]의 (1)의 (ii)).

**1.** $a \in \operatorname{ins}(\mathcal{J})$이고 $a \notin f(\mathbb{D})$라 하자. $a \notin \mathcal{J} = f(\mathbb{T})$이므로 $a \notin f(C(0, 1))$이고, $z \in C(0, 1)$에서의 값이 $f(z) - a$인 함수는 연속이고 $0$을 값으로 갖지 않는다. [[continuous-logarithm|연속 로그]]의 (6)에 의해 이 함수는 연속 로그를 갖고, (7)의 (i)을 닫힌 연속 경로 $e_0$에 쓰면 $W(\gamma - a, 0) = 0$, 곧 $W(\gamma, a) = 0$이다. 그런데 $a \in \operatorname{ins}(\mathcal{J})$이므로 [[winding-number-of-a-simple-closed-curve|단순 닫힌 곡선의 감는 수]]의 (1)에 의해 $W(\gamma, a) \ne 0$이다. 모순이다.

**2.** $\mathbb{T}$에서 $f(z) = z$이므로 $\mathcal{J} = \mathbb{T}$이고 $\operatorname{ins}(\mathcal{J}) = \mathbb{D}$이다. $f(0) = 3 \notin \mathbb{D}$이다.

**3.** $f$가 단사이면 [[invariance-of-domain-in-the-plane|평면에서의 영역의 불변성]]의 (1)에 의해 $f(\mathbb{D}) = \operatorname{ins}(\mathcal{J})$이다.

거꾸로는 성립하지 않는다. $|z| \le \tfrac{1}{2}$이면 $f(z) = 0$이고 $\tfrac{1}{2} \le |z| \le 1$이면 $f(z) = \dfrac{2|z| - 1}{|z|}\,z$로 정하자. $|z| = \tfrac{1}{2}$에서 두 식의 값이 $0$으로 같으므로 [[pasting-lemma|붙이기 보조정리]]의 (3)에 의해 $f$는 연속이다. $\mathbb{T}$에서 $f(z) = z$이므로 $\mathcal{J} = \mathbb{T}$이다. $\tfrac{1}{2} \le |z| < 1$이면 $|f(z)| = 2|z| - 1 < 1$이므로 $f(\mathbb{D}) \subseteq \mathbb{D}$이고, 1과 함께 $f(\mathbb{D}) = \mathbb{D} = \operatorname{ins}(\mathcal{J})$이다. 그러나 $f(0) = f(\tfrac{1}{4}) = 0$이므로 $f$는 단사가 아니다.
:::
