---
title: 보르수크–울람 정리의 따름
title_en: "Consequences of the Borsuk–Ulam Theorem"
aliases: ["뤼스테르니크–시니렐만 정리", "구면을 덮는 닫힌집합", "Lusternik–Schnirelmann theorem", "closed covers of the sphere"]
kind: theorem
field: low-dimensional-topology
msc: ["55M20", "55M30"]
level: undergrad
summary: "닫힌 공에서 정의되고 경계에서 홀함수인 연속 사상은 0 을 값으로 갖는다. k차원 구면을 닫힌집합 k + 1개로 덮으면 그 가운데 하나는 대척점의 쌍을 품고, k + 2개로는 그렇지 않게 덮을 수 있다."
requires: [unit-sphere-in-rn, open-ball, continuous-map, closed-set, borsuk-ulam-theorem, pasting-lemma, distance-to-a-set, rn-identifications-and-concatenation, continuity-of-maps-into-rn, brouwer-fixed-point-theorem]
proof: full
sources:
  - ref: carbery-brouwer-borsuk-ulam
    loc: "§1, p. 1; §2, p. 2"
    checked: original
    note: "출처는 보르수크–울람 정리가 닫힌 공에서 차원이 하나 낮은 구면으로 가고 경계에서 홀함수인 매끄러운 사상이 없다는 것과 같고, 이것이 브라우어 고정점 정리의 일반화라고 적는다. (1)의 (ii)는 이 진술을 연속 사상에 대해 적은 것이다. §1 은 고정점이 없는 사상에서 경계를 고정하는 사상을 만드는 단계를 적는다. 비고 '브라우어 고정점 정리와의 관계'의 단계와 같다. 닫힌집합으로 덮는 (2)와 (3)은 이 문헌에 없고, 증명은 거리함수와 직접 계산으로 한다. 뤼스테르니크–시니렐만 정리는 (2)를 흔히 부르는 이름이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$k$는 자연수이고, $\mathbb{S}^k$와 $\mathbb{S}^{k-1}$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 것이다. $C(0, 1) = \{x \in \mathbb{R}^k : \lVert x \rVert \le 1\}$은 [[open-ball|닫힌 공]]이고, 단위구면의 (6)에 의해 $\mathbb{S}^{k-1} = \{x \in C(0, 1) : \lVert x \rVert = 1\}$이다. 연속은 [[continuous-map|위상공간 사이의 연속함수]], 닫힌집합은 [[closed-set|닫힌집합]]의 것이다. 구면의 두 점 $x$, $-x$를 **대척점**이라 한다. 다음이 성립한다.

1. (경계에서 홀인 사상)
   - (i) $g : C(0, 1) \to \mathbb{R}^k$가 연속이고 모든 $x \in \mathbb{S}^{k-1}$에서 $g(-x) = -g(x)$이면 $g(x) = 0_{\mathbb{R}^k}$인 $x \in C(0, 1)$이 있다.
   - (ii) 연속함수 $g : C(0, 1) \to \mathbb{S}^{k-1}$로서 모든 $x \in \mathbb{S}^{k-1}$에서 $g(-x) = -g(x)$인 것은 없다. 특히 모든 $x \in \mathbb{S}^{k-1}$에서 $g(x) = x$인 것은 없다.
2. (닫힌집합 $k + 1$개로 덮기) $F_1, \dots, F_{k+1}$이 $\mathbb{S}^k$의 닫힌집합이고 $\mathbb{S}^k = F_1 \cup \cdots \cup F_{k+1}$이면, $x \in F_i$이고 $-x \in F_i$인 $i \in \{1, \dots, k + 1\}$과 $x \in \mathbb{S}^k$가 있다. $F_i$ 가운데 공집합이 있어도 된다.
3. ($k + 2$개이면 거짓이다) $\delta = (k + 1)^{-1}$로 두고 $i \in \{1, \dots, k + 1\}$에서
   $$
   \begin{aligned}
   F_i &= \{x \in \mathbb{S}^k : x_i \ge \delta\}, \\
   F_{k+2} &= \{x \in \mathbb{S}^k : \text{모든 } i \text{에서 } \\
   &\qquad x_i \le \delta\}
   \end{aligned}
   $$
   로 정하자. $F_1, \dots, F_{k+2}$는 $\mathbb{S}^k$를 덮는 닫힌집합이고, 어느 것도 대척점 $x$, $-x$를 함께 품지 않는다.
:::

:::english
Let $k \ge 1$ and $C(0, 1) = \{x \in \mathbb{R}^k : \lVert x \rVert \le 1\}$, so that $\mathbb{S}^{k-1} = \{x \in C(0, 1) : \lVert x \rVert = 1\}$. Two points $x$, $-x$ of a sphere are called **antipodal**.

1. (i) If $g : C(0, 1) \to \mathbb{R}^k$ is continuous and $g(-x) = -g(x)$ for all $x \in \mathbb{S}^{k-1}$, then $g(x) = 0_{\mathbb{R}^k}$ for some $x \in C(0, 1)$. (ii) There is no continuous $g : C(0, 1) \to \mathbb{S}^{k-1}$ with $g(-x) = -g(x)$ for all $x \in \mathbb{S}^{k-1}$. In particular there is none with $g(x) = x$ for all $x \in \mathbb{S}^{k-1}$.
2. If $F_1, \dots, F_{k+1}$ are closed subsets of $\mathbb{S}^k$ and $\mathbb{S}^k = F_1 \cup \cdots \cup F_{k+1}$, then there are $i \in \{1, \dots, k + 1\}$ and $x \in \mathbb{S}^k$ with $x \in F_i$ and $-x \in F_i$. Some of the $F_i$ may be empty.
3. Put $\delta = (k + 1)^{-1}$, $F_i = \{x \in \mathbb{S}^k : x_i \ge \delta\}$ for $i \in \{1, \dots, k + 1\}$ and $F_{k+2} = \{x \in \mathbb{S}^k : x_i \le \delta \text{ for all } i\}$. Then $F_1, \dots, F_{k+2}$ are closed sets covering $\mathbb{S}^k$, and none of them contains two antipodal points $x$, $-x$.
:::

## 직관

(1)은 구면의 정리를 공의 정리로 옮긴 것입니다. 구면의 위쪽 반구를 위에서 내려다보면 닫힌 공이 보이고, 테두리가 공의 경계입니다. 공에서 정의된 함수를 위쪽 반구에 그대로 싣고, 아래쪽 반구에는 부호를 바꾸어 실으면 구면 전체의 홀함수가 됩니다. 테두리에서 두 정의가 맞으려면 경계에서 홀함수이면 됩니다.

(1)의 (ii)의 마지막 문장은 [[sphere-is-not-a-retract-of-ball|구면은 공의 수축이 아니다]]의 (3)과 같은 진술이고, [[brouwer-fixed-point-theorem|브라우어 고정점 정리]]를 증명하는 데 쓰인 사실입니다. 경계의 점을 모두 고정하는 사상은 경계에서 홀함수이므로, (1)은 더 많은 사상에 대해 말합니다.

(2)는 공의 겉면을 색칠하는 문제로 읽을 수 있습니다. 보통의 공($k = 2$)의 겉면을 닫힌 조각 세 개로 덮으면, 어느 한 조각은 정반대인 두 점을 함께 품습니다. (3)은 조각이 네 개이면 피할 수 있다고 말합니다. 정사면체를 공의 겉면에 부풀려 놓은 네 면처럼, 조각이 충분히 작으면 정반대인 두 점을 함께 품지 못합니다.

## 증명

:::idea
(1)은 위쪽 반구에 $g$를, 아래쪽 반구에 부호를 바꾼 $g$를 실어 홀함수를 만든다. (2)는 앞의 $k$개 집합까지의 거리 $k$개를 성분으로 하는 함수에 보르수크–울람 정리를 쓴다. 어떤 성분이 $0$이면 그 집합이 대척점을 품고, 모두 $0$이 아니면 마지막 집합이 품는다. (3)은 $F_{k+2}$가 대척점을 품으면 모든 좌표의 절댓값이 $\delta$ 이하가 되어 노름이 $1$보다 작아진다는 것을 본다.
:::

:::hint
$x$와 $-x$가 $F_1$까지 같은 거리에 있고 $x \in F_1$이면 $-x$는 어디에 있는가?
:::

:::hint
$|x_1|, \dots, |x_{k+1}|$이 모두 $\delta$ 이하이면 $\lVert x \rVert^2$은 얼마 이하인가?
:::

:::proof
**(1).** (i) $\mathbb{R}^{k+1}$의 점을 [[rn-identifications-and-concatenation|이어 붙인 벡터]] $x \frown se_1$ ($x \in \mathbb{R}^k$, $s \in \mathbb{R}$)로 쓴다. $x \frown se_1 \in \mathbb{S}^k$이면 $\lVert x \rVert^2 + s^2 = 1$이므로 $x \in C(0, 1)$이다. $f : \mathbb{S}^k \to \mathbb{R}^k$을
$$
\begin{aligned}
&f(x \frown se_1) \\
&= \begin{cases} g(x) & (s \ge 0) \\ -g(-x) & (s \le 0) \end{cases}
\end{aligned}
$$
로 정한다. $s = 0$이면 $\lVert x \rVert = 1$이고 가정에 의해 $-g(-x) = g(x)$이므로 두 값은 같다. $s \ge 0$인 부분과 $s \le 0$인 부분은 $\mathbb{S}^k$에서 닫혀 있고 $f$는 각각에서 연속이므로 [[pasting-lemma|붙이기 보조정리]]의 (3)에 의해 $f$는 연속이다. $s \ge 0$이면 $f((-x) \frown (-s)e_1) = -g(x) = -f(x \frown se_1)$이고, $s \le 0$이면 $f((-x) \frown (-s)e_1) = g(-x) = -f(x \frown se_1)$이다. 따라서 $f$는 홀함수이고, [[borsuk-ulam-theorem|보르수크–울람 정리]]의 (1)에 의해 $f(x \frown se_1) = 0_{\mathbb{R}^k}$인 점이 있다. $s \ge 0$이면 $g(x) = 0_{\mathbb{R}^k}$이고, $s \le 0$이면 $g(-x) = 0_{\mathbb{R}^k}$이다.

(ii) $\mathbb{S}^{k-1}$에는 영벡터가 없으므로 (i)에서 나온다. 모든 $x \in \mathbb{S}^{k-1}$에서 $g(x) = x$이면 $g(-x) = -x = -g(x)$이다.

**(2).** $i \in \{1, \dots, k\}$에서 $f_i : \mathbb{S}^k \to \mathbb{R}$를, $F_i \ne \emptyset$이면 $f_i(x) = \operatorname{dist}(x, F_i)$, $F_i = \emptyset$이면 $f_i(x) = 1$로 정한다. $f_i$는 연속이고([[distance-to-a-set|점과 집합 사이의 거리]]의 (3)), $f_i(x) = 0$인 것은 정확히 $x \in F_i$일 때이다(같은 항목의 (5)). $f_1, \dots, f_k$를 성분으로 하는 $f : \mathbb{S}^k \to \mathbb{R}^k$은 연속이므로([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (1)) 보르수크–울람 정리의 (2)에 의해 $f(x) = f(-x)$인 $x$가 있다. $f_i(x) = 0$인 $i \le k$가 있으면 $f_i(-x) = 0$이므로 $x, -x \in F_i$이다. 그런 $i$가 없으면 $x$와 $-x$는 $F_1, \dots, F_k$의 어느 것에도 들지 않으므로 둘 다 $F_{k+1}$에 든다.

**(3).** $x$의 성분은 $x$에 대해 연속이므로 $F_1, \dots, F_{k+2}$는 닫힌집합이다. $x \in \mathbb{S}^k$가 $F_1, \dots, F_{k+1}$의 어느 것에도 들지 않으면 모든 $i$에서 $x_i < \delta$이므로 $x \in F_{k+2}$이다. 따라서 이들은 $\mathbb{S}^k$를 덮는다.

$i \le k + 1$이고 $x, -x \in F_i$이면 $x_i \ge \delta$이고 $-x_i \ge \delta$이므로 $0 \ge 2\delta > 0$이 되어 모순이다. $x, -x \in F_{k+2}$이면 모든 $i$에서 $x_i \le \delta$이고 $-x_i \le \delta$, 곧 $|x_i| \le \delta$이므로
$$
\begin{aligned}
1 &= \lVert x \rVert^2 = x_1^2 + \cdots + x_{k+1}^2 \\
&\le (k + 1)\delta^2 = \delta \le \frac{1}{2}
\end{aligned}
$$
이 되어 모순이다.
:::

## 예시와 반례

:::example[k = 1 일 때의 (2)와 (3)]
원 $\mathbb{S}^1$을 닫힌집합 두 개로 덮으면 하나는 대척점의 쌍을 품습니다. 예컨대 위쪽 닫힌 반원과 아래쪽 닫힌 반원으로 덮으면 둘 다 $e_1$과 $-e_1$을 품습니다. 원을 길이가 같은 닫힌 호 세 개로 나누면 호 하나의 각은 $2\pi/3$이고 $\pi$보다 작으므로 어느 호도 대척점의 쌍을 품지 않습니다.
:::

:::counterexample[닫힌집합이 아니면]
$\mathbb{S}^1$에서 $x_2 > 0$이거나 $x = e_1$인 점의 집합을 $A$, 나머지를 $A'$이라 합시다. $A \cup A' = \mathbb{S}^1$이고, $x \in A$이면 $-x \in A'$이므로 둘 다 대척점의 쌍을 품지 않습니다. $A$는 $-e_1$에 얼마든지 가까운 점을 품지만 $-e_1$을 품지 않으므로 닫힌집합이 아닙니다.
:::

:::remark[브라우어 고정점 정리와의 관계]
$k$가 자연수이고 $C(0, 1) \subseteq \mathbb{R}^k$이라 합시다. 고정점이 없는 연속함수 $C(0, 1) \to C(0, 1)$이 있으면 경계의 점을 모두 고정하는 연속함수 $C(0, 1) \to \mathbb{S}^{k-1}$을 만들 수 있다는 것이 브라우어 고정점 정리의 증명의 한 단계입니다. 그래서 (1)의 (ii)에서 [[brouwer-fixed-point-theorem|브라우어 고정점 정리]]의 (1)이 다시 나옵니다.
:::

## 확인 질문

:::check[(1)의 (i)에서 $k = 1$이면 무엇을 말하는가?]
$C(0, 1)$은 $\mathbb{R}^1$의 닫힌구간 $\{te_1 : -1 \le t \le 1\}$이고, 양 끝에서 부호가 반대인 연속함수는 어딘가에서 $0$이 된다는 말입니다. 양 끝의 값이 $0$이어도 됩니다.
:::

:::check[(2)에서 $F_1 = \mathbb{S}^k$이고 나머지가 모두 공집합이면 증명은 어떻게 되는가?]
$f_1$은 늘 $0$이고 $i \ge 2$에서 $f_i$는 늘 $1$이므로 $f$는 상수입니다. 모든 $x$에서 $f(x) = f(-x)$이고 $f_1(x) = 0$이므로 $F_1$이 대척점의 쌍을 품습니다. $k = 1$이면 $f$의 성분은 $f_1$ 하나뿐이고 결론은 같습니다.
:::
