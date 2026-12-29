---
title: 야니셰프스키 정리
title_en: Janiszewski's Theorem
aliases: [야니셰프스키의 정리, 두 콤팩트 집합의 합집합과 분리, 프라그멘–브라우어 성질, Janiszewski theorem, Phragmén–Brouwer property]
kind: theorem
field: algebraic-topology
msc: ["54D05", "55M25"]
level: undergrad
summary: 평면의 두 콤팩트 집합 A 와 B 의 교집합이 연결이고 A 도 B 도 두 점 a, b 를 가르지 않으면, 합집합도 a 와 b 를 가르지 않는다. 교집합이 공집합이어도 된다. 교집합이 연결이 아니면 거짓이 되는 예를 원의 두 반호에서 볼 수 있다.
requires: [compact-space, connected-space, separation-by-a-compact-plane-set, logarithm-criterion-for-plane-separation, continuous-logarithm, pasting-lemma]
proof: full
sources:
  - ref: isabelle-hol-plane-topology
    loc: "Janiszewski_weak, Jordan_Curve.thy:13–16; Janiszewski, Jordan_Curve.thy:115–119; Janiszewski_connected, Jordan_Curve.thy:155–159"
    checked: original
    note: "출처 Janiszewski_weak 는 콤팩트 집합 S, T 의 교집합이 연결이고 a 와 b 가 S 의 여집합의 한 성분에, 또 T 의 여집합의 한 성분에 들면 합집합의 여집합의 한 성분에 든다는 진술로 이 항목의 (1)과 같다. 출처의 증명도 (x − a)/|x − a| 를 (x − b)/|x − b| 로 나눈 함수를 exp(i g) 꼴로 쓰는 g 를 두 집합에서 잡아 교집합에서의 차 2nπ 를 고쳐 붙이는 것이고, 교집합이 공집합인 경우를 따로 나눈다. 이 항목의 증명은 같은 길을 복소수값 연속 로그로 적은 것이다. 출처 Janiszewski 는 둘 가운데 하나가 닫힌집합이기만 하면 되는 꼴이고, 이 항목은 둘 다 콤팩트인 꼴만 싣는다. Janiszewski_connected 가 이 항목의 (2)에 대응한다(출처는 하나가 닫힌집합이면 된다)."
  - ref: brown-jordan-curve-theorem
    loc: "4절, Phragmen-Brouwer Property 의 정의와 원의 예, Proposition 4.1 과 그 증명 (p.5), Proposition 4.2 (p.6)"
    checked: original
    note: "출처는 서로소인 두 닫힌집합 D, E 가운데 어느 것도 a 와 b 를 가르지 않으면 합집합도 가르지 않는 성질을 Phragmen-Brouwer Property 라 부르고, Proposition 4.1 의 증명에서 기본 준군을 써서 이 성질의 충분조건을 얻고, 구면 등이 이 성질을 갖는다는 것을 이끌어 낸다. 이 항목의 (1)에서 A ∩ B = ∅ 인 경우가 평면의 콤팩트 집합에 대한 그 성질이다. 출처가 드는 이 성질이 없는 공간의 예는 원이다. 반례 '원의 위쪽 반호와 아래쪽 반호'는 원을 평면 안에 놓고 두 점에서 만나는 두 호로 나눈 것이다. 출처의 예는 원 자체를 공간 X 로 보고 두 점을 뺀다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$A$와 $B$는 $\mathbb{C}$의 [[compact-space|콤팩트 부분집합]]이고, 그 교집합 $A \cap B$는 [[connected-space|연결 부분집합]]이라 하자. $A \cap B = \emptyset$이어도 된다(공집합은 연결 부분집합이다). "가른다"와 "평면을 나눈다"는 [[separation-by-a-compact-plane-set|평면의 콤팩트 집합과 그 여집합의 성분]]의 것이다.

1. (두 점) $a, b \in \mathbb{C} - (A \cup B)$라 하자. $A$가 $a$와 $b$를 가르지 않고 $B$도 $a$와 $b$를 가르지 않으면, $A \cup B$도 $a$와 $b$를 가르지 않는다.
2. (평면 전체) $A$도 $B$도 평면을 나누지 않으면 $A \cup B$도 평면을 나누지 않는다.
:::

:::english
Let $A$ and $B$ be compact subsets of $\mathbb{C}$ whose intersection $A \cap B$ is a connected subset. The case $A \cap B = \emptyset$ is allowed (the empty set is a connected subset). "Separates" and "divides the plane" are as in the entry on the components of the complement of a compact plane set.

1. (Two points) Let $a, b \in \mathbb{C} - (A \cup B)$. If $A$ does not separate $a$ and $b$ and $B$ does not separate $a$ and $b$, then $A \cup B$ does not separate $a$ and $b$.
2. (The whole plane) If neither $A$ nor $B$ divides the plane, then $A \cup B$ does not divide the plane.
:::

## 직관

연못 두 개가 있는 들판에서 $a$에서 $b$로 걸어간다고 합시다. 첫째 연못만 있으면 돌아갈 수 있고 둘째 연못만 있어도 돌아갈 수 있습니다. 두 연못이 떨어져 있으면 둘 다 있을 때도 돌아갈 길이 있습니다. 두 연못이 한 군데에서만 붙어 있어도 그렇습니다. 그러나 두 연못이 두 군데에서 붙어 있으면 함께 고리를 이루어 한 점을 가둘 수 있습니다.

연속 로그로 보면 까닭이 드러납니다. $A$ 위의 로그와 $B$ 위의 로그가 따로 있을 때, 붙은 데가 한 덩어리이면 거기서 두 로그의 차가 상수 하나이므로 한쪽을 그만큼 옮겨 맞출 수 있습니다. 붙은 데가 두 덩어리이면 차가 덩어리마다 달라 한꺼번에 맞출 수 없을 수 있습니다.

## 증명

:::idea
연속 로그로 하는 판정에 의해 $(z - a)/(z - b)$의 연속 로그가 $A$ 위에도 $B$ 위에도 있습니다. $A \cap B$가 연결이므로 두 로그의 차는 거기서 $2\pi i$의 정수배인 상수입니다. 하나를 그만큼 옮겨 붙이면 $A \cup B$ 위의 연속 로그가 됩니다.
:::

:::hint
$A \cap B$에서 두 로그의 차는 어떤 값을 가질 수 있습니까? $A \cap B$가 연결이면 그 차는 어떻게 됩니까?
:::

:::proof
**(1).** $f(z) = (z - a)/(z - b)$는 $A \cup B$에서 연속이고 $0$을 값으로 갖지 않는다. [[logarithm-criterion-for-plane-separation|연속 로그로 하는 분리의 판정]]의 (4)의 (i)에 의해 $f$는 $A$ 위에서 연속 로그 $g_A$를, $B$ 위에서 연속 로그 $g_B$를 갖는다. $g_A$와 $g_B$를 $A \cap B$로 제한한 것은 둘 다 $f|_{A \cap B}$의 연속 로그이고 $A \cap B$는 연결이므로, [[continuous-logarithm|연속 로그]]의 (2)에 의해 정수 $k$가 있어 모든 $z \in A \cap B$에서 $g_B(z) = g_A(z) + 2\pi i k$이다. $A \cap B = \emptyset$이면 $k = 0$으로 둔다.

$A$에서 $g = g_A$, $B$에서 $g = g_B - 2\pi i k$로 두면 두 식은 $A \cap B$에서 같다. $A$와 $B$는 $\mathbb{C}$의 닫힌집합이므로 $A \cup B$에서도 닫힌집합이고, [[pasting-lemma|붙이기 보조정리]]의 (1)과 (3)에 의해 $g : A \cup B \to \mathbb{C}$는 연속이다. 같은 항목 [[continuous-logarithm|연속 로그]]의 (2)에 의해 $g_B - 2\pi i k$도 $f|_B$의 연속 로그이므로 $g$는 $A \cup B$ 위에서 $f$의 연속 로그이다. $A \cup B$는 [[compact-space]]의 (6)에 의해 콤팩트이고, 판정의 (4)의 (i)에 의해 $A \cup B$는 $a$와 $b$를 가르지 않는다.

**(2).** $a, b \in \mathbb{C} - (A \cup B)$라 하자. $A$와 $B$는 평면을 나누지 않으므로 어떤 두 점도 가르지 않고([[separation-by-a-compact-plane-set|평면의 콤팩트 집합과 그 여집합의 성분]]의 (4)의 (ii)), (1)에 의해 $A \cup B$는 $a$와 $b$를 가르지 않는다. $a$, $b$는 아무 두 점이므로 같은 (ii)에 의해 $A \cup B$는 평면을 나누지 않는다.
:::

## 예시와 반례

:::counterexample[원의 위쪽 반호와 아래쪽 반호]
$A = \{z \in \mathbb{T} : 0 \le \operatorname{Im} z\}$, $B = \{z \in \mathbb{T} : \operatorname{Im} z \le 0\}$이라 합시다. $A \cap B = \{1, -1\}$은 연결이 아닙니다. $0$에서 $-2i$로 가는 선분과 $-2i$에서 $2$로 가는 선분을 이은 연속 경로는 $A$를 만나지 않습니다. 앞의 선분의 점은 $\mathbb{T}$와 $-i$에서만 만나고, 뒤의 선분의 점은 $2t - 2(1 - t)i$($0 \le t \le 1$)로 그 절댓값의 제곱이 $4t^2 + 4(1 - t)^2 \ge 2$이기 때문입니다. 따라서 $A$는 $0$과 $2$를 가르지 않고, 켤레를 취하면 $B$도 가르지 않습니다. 그러나 $A \cup B = \mathbb{T}$는 $0$과 $2$를 가릅니다.
:::

:::example[서로소인 두 원]
$A = \{z : |z| = 1\}$, $B = \{z : |z - 5| = 1\}$이라 합시다. $A \cap B = \emptyset$이므로 (1)을 쓸 수 있습니다. $a = 2$, $b = 3 + i$는 $A$도 $B$도 가르지 않으므로 $A \cup B$도 가르지 않습니다. $a = 0$, $b = 2$이면 $A$가 이미 가르므로 (1)의 가정이 성립하지 않습니다.
:::

## 확인 질문

:::check[$A$와 $B$가 평면을 나누지 않고 $A \cap B$가 연결이 아니면 $A \cup B$는 늘 평면을 나누는가?]
이 항목은 그것을 말하지 않습니다. (2)는 $A \cap B$가 연결일 때의 진술이고, 연결이 아닐 때 어떻게 되는지는 말하지 않습니다. 반례 '원의 위쪽 반호와 아래쪽 반호'에서는 나누지만, $A = \{0, 1\}$, $B = \{0, 1, 2\}$이면 $A \cap B = \{0, 1\}$은 연결이 아닌데 $A \cup B = B$는 평면을 나누지 않습니다.
:::

:::check[증명에서 $A \cap B$가 연결이라는 가정은 어디에 쓰이는가?]
$g_B - g_A$가 $A \cap B$ 전체에서 상수 $2\pi i k$ 하나라는 데에 쓰입니다. $A \cap B$의 두 점에서 차가 다르면 $g_B$에 상수를 더해서는 두 점에서 한꺼번에 $g_A$와 맞출 수 없습니다.
:::
