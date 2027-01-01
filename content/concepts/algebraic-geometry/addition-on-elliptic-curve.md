---
title: 타원곡선의 덧셈
title_en: Addition on an Elliptic Curve
aliases: [타원곡선의 덧셈, 점의 덧셈, 현과 접선의 방법, addition on an elliptic curve, elliptic curve group law, chord-and-tangent law]
kind: definition
field: algebraic-geometry
msc: ["11G05", "14H52"]
level: undergrad
summary: 타원곡선의 두 점의 합을 정한다. 무한원점을 더하면 그대로이고, 부호가 반대인 두 점의 합은 무한원점이며, 나머지 경우에는 두 점의 직선이 곡선과 만나는 셋째 점의 부호를 바꾼 점이다. 교환법칙, 항등원과 역원, 합의 부호, 체를 옮겨도 합이 지켜진다는 것을 보인다. 결합법칙은 여기서 주장하지 않는다.
requires: [field, ring-homomorphism, binary-operation, elliptic-curve, points-of-an-elliptic-curve, slope-of-chord-or-tangent, rational-numbers-field]
sources:
  - ref: zwegers-group-law
    loc: "1절 Introduction and statement of results, Definition 1.2 와 Theorem 1.3 뒤의 문단 (p.1); 3절 Proof of Theorem 1.4, Lemma 3.1 (b), (d) 와 그 증명 (p.4–5)"
    checked: original
    note: "정의의 세 경우는 Definition 1.2 의 (a), (b), (c) 와 같다. 출처는 교환법칙과 항등원, 역원이 정의에서 분명하다고 적는다. (2)는 Lemma 3.1 (b) 이고 증명의 길도 같다. (3)은 출처에서는 Lemma 3.1 (d) 로, 소거 (P₁ + P₂) + (−P₁) = P₂ 에서 이끌어 내는데, 이 항목은 정의의 경우를 보아 바로 얻는다. (4)는 이 항목이 더한 것이다."
  - ref: stein-elementary-number-theory
    loc: "6.2절 The Group Structure on an Elliptic Curve, Algorithm 6.2.1 과 Theorem 6.2.2 뒤의 문단 (p.126), Proposition 6.2.4 의 증명 뒤의 문단 (p.127)"
    checked: original
    note: "출처는 합을 네 단계의 알고리즘으로 정의하고, 두 점이 정하는 직선이 곡선과 만나는 셋째 점을 x축에 대해 뒤집은 것이라고 설명한다. 출처는 x좌표가 같고 y₁ = −y₂ 이면 합이 O 라고 적는데, 이것은 이 항목의 둘째 경우와 같다. 역원은 (x, y) + (x, −y) = O 에서, 교환법칙은 두 점을 바꾸어도 직선이 그대로라는 것에서 나온다고 적는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-22
---

:::statement
$F$가 표수가 $2$도 $3$도 아닌 [[field|체]]이고 $(a, b)$가 $F$ 위의 [[elliptic-curve|타원곡선]]이라 하자. $E_{a,b}(F)$, 무한원점 $\mathbf{o}$, 좌표를 갖는 점, $-P$는 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것이다. $P, Q \in E_{a,b}(F)$에 대하여 두 점의 **합**(sum) $P + Q \in E_{a,b}(F)$를 다음과 같이 정한다.

- (가) $P = \mathbf{o}$이면 $P + Q = Q$이고, $Q = \mathbf{o}$이면 $P + Q = P$이다. 둘 다 $\mathbf{o}$이면 두 문장이 모두 $\mathbf{o}$를 준다.
- (나) $P$가 좌표를 갖는 점이고 $Q = -P$이면 $P + Q = \mathbf{o}$이다.
- (다) $P = (x_1, y_1)$, $Q = (x_2, y_2)$가 좌표를 갖는 점이고 $Q \ne -P$이면, [[slope-of-chord-or-tangent|현과 접선의 기울기와 셋째 점]]의 $\lambda = \lambda(P, Q)$에 대하여 $P + Q = (x_3, y_3)$이다. 여기서
  $$
  \begin{aligned}
  x_3 &= \lambda^2 - x_1 - x_2, \\
  y_3 &= -y_1 - \lambda(x_3 - x_1)
  \end{aligned}
  $$
  이다.

세 경우는 겹치지 않고 모든 $P$, $Q$를 덮으며, (다)의 $(x_3, y_3)$은 그 항목의 (2)에 의해 $E_{a,b}(F)$의 점이다. 두 점에 합을 대응시키는 함수 $E_{a,b}(F) \times E_{a,b}(F) \to E_{a,b}(F)$를 타원곡선의 **덧셈**(addition)이라 한다. $P + (-Q)$를 $P - Q$로 쓴다.

다음이 성립한다. $P, Q \in E_{a,b}(F)$이다.

1. (교환, 항등원, 역원) 덧셈은 $E_{a,b}(F)$ 위의 [[binary-operation|이항연산]]이고 교환법칙 $P + Q = Q + P$를 만족한다. $\mathbf{o}$는 덧셈의 항등원이고, $-P$는 덧셈에 대한 $P$의 역원이다. 곧 $P + (-P) = (-P) + P = \mathbf{o}$이다.
2. (합의 부호) $-(P + Q) = (-P) + (-Q)$이다.
3. (합이 무한원점일 때) $P + Q = \mathbf{o}$인 것은 정확히 $Q = -P$일 때이다.
4. (체를 옮기기) $K$가 체이고 $\varphi : F \to K$가 $\varphi(1) = 1$인 [[ring-homomorphism|환 준동형]]이면, [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 (4)의 함수 $\varphi_* : E_{a,b}(F) \to E_{\varphi(a),\varphi(b)}(K)$는
   $$
   \varphi_*(P + Q) = \varphi_*(P) + \varphi_*(Q)
   $$
   를 만족한다. 왼쪽은 $E_{a,b}(F)$의 덧셈이고 오른쪽은 $E_{\varphi(a),\varphi(b)}(K)$의 덧셈이다.

이 항목은 결합법칙을 말하지 않는다. 그래서 세 점의 합에는 괄호를 쓴다.
:::

:::english
Let $F$ be a field whose characteristic is neither $2$ nor $3$, and let $(a, b)$ be an elliptic curve over $F$. For $P, Q \in E_{a,b}(F)$ the **sum** $P + Q \in E_{a,b}(F)$ is defined as follows.

- (a) If $P = \mathbf{o}$, then $P + Q = Q$; if $Q = \mathbf{o}$, then $P + Q = P$. If both are $\mathbf{o}$, both sentences give $\mathbf{o}$.
- (b) If $P$ is a point with coordinates and $Q = -P$, then $P + Q = \mathbf{o}$.
- (c) If $P = (x_1, y_1)$ and $Q = (x_2, y_2)$ are points with coordinates and $Q \ne -P$, then with the slope $\lambda = \lambda(P, Q)$ we put $P + Q = (x_3, y_3)$, where
  $$
  \begin{aligned}
  x_3 &= \lambda^2 - x_1 - x_2, \\
  y_3 &= -y_1 - \lambda(x_3 - x_1).
  \end{aligned}
  $$

The three cases do not overlap and cover all $P$, $Q$, and $(x_3, y_3)$ in (c) is a point of $E_{a,b}(F)$. The function $E_{a,b}(F) \times E_{a,b}(F) \to E_{a,b}(F)$ sending two points to their sum is called the **addition** of the elliptic curve. We write $P - Q$ for $P + (-Q)$.

The following hold for $P, Q \in E_{a,b}(F)$.

1. (Commutativity, identity, inverses) Addition is a binary operation on $E_{a,b}(F)$ and is commutative: $P + Q = Q + P$. The point $\mathbf{o}$ is the identity element, and $-P$ is an inverse of $P$; that is, $P + (-P) = (-P) + P = \mathbf{o}$.
2. (Sign of a sum) $-(P + Q) = (-P) + (-Q)$.
3. (When the sum is the point at infinity) $P + Q = \mathbf{o}$ if and only if $Q = -P$.
4. (Change of field) Let $K$ be a field and $\varphi : F \to K$ a ring homomorphism with $\varphi(1) = 1$. Then the function $\varphi_* : E_{a,b}(F) \to E_{\varphi(a),\varphi(b)}(K)$ satisfies
   $$
   \varphi_*(P + Q) = \varphi_*(P) + \varphi_*(Q).
   $$
   The left side uses the addition of $E_{a,b}(F)$ and the right side that of $E_{\varphi(a),\varphi(b)}(K)$.

This entry makes no claim about associativity, so sums of three points are written with parentheses.
:::

## 직관

당구공이 벽에 맞고 튀는 것처럼, 두 점의 합은 두 동작으로 얻습니다. 먼저 두 점을 지나는 직선(두 점이 같으면 접선)을 그어 곡선과 다시 만나는 점을 찾고, 그 점을 가로축에 대해 뒤집습니다. (다)의 식은 이 두 동작을 좌표로 적은 것입니다. 직선 위의 셋째 점이 $(x_3, -y_3)$이고, 뒤집은 것이 $(x_3, y_3)$입니다.

뒤집지 않으면 아래 반례에서처럼 항등원이 없을 수 있습니다. 뒤집기로 하면 $\mathbf{o}$가 세로 직선의 끝에 있는 점 노릇을 합니다. $P$와 $\mathbf{o}$를 잇는 세로 직선이 곡선과 다시 만나는 점은 $-P$이고, 뒤집으면 $P$입니다. $P$와 $-P$를 잇는 세로 직선은 좌표를 갖는 다른 점을 지나지 않으므로 셋째 점은 $\mathbf{o}$입니다. (가)와 (나)는 그림의 이 규칙을 정의로 못 박은 것입니다.

교환법칙은 두 점을 바꾸어도 직선이 같다는 것뿐입니다. 결합법칙은 다릅니다. $(P + Q) + R$과 $P + (Q + R)$은 저마다 다른 직선을 두 번씩 그어 얻는 점이라, 같아야 할 까닭이 그림에서 바로 보이지 않습니다. 이 항목은 결합법칙 없이 정의만으로 말할 수 있는 것만 모읍니다.

:::figure{name="addition-on-elliptic-curve" alt="타원곡선 그림 둘. 왼쪽은 서로 다른 점 P, Q를 지나는 직선이 곡선과 다시 만나는 점을 가로축에 대해 뒤집어 P + Q를 얻고, 오른쪽은 P에서의 접선으로 같은 일을 하여 P + P를 얻는다."}
실수 위의 타원곡선 $y^2 = x^3 - 4x + 1$에서 두 동작을 그렸습니다. 왼쪽은 $P = (-2, 1)$, $Q = (0, -1)$이고 $P + Q = (3, 4)$입니다. 오른쪽은 $P = (-1, 2)$에서 그은 접선입니다. 속이 빈 점이 직선 위의 셋째 점이고, 이것을 가로축에 대해 뒤집은 주황 점이 합입니다.
:::

:::remark[(1)–(4)의 증명]
"점 항목"은 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]을, "기울기 보조정리"는 [[slope-of-chord-or-tangent|현과 접선의 기울기와 셋째 점]]을 뜻한다.

**1의 증명.** 정의에 의해 합은 언제나 $E_{a,b}(F)$의 원소 하나이므로 덧셈은 이항연산이다. (가)에 의해 $\mathbf{o}$는 항등원이다. $P = \mathbf{o}$이면 $-P = \mathbf{o}$이므로 $P + (-P) = \mathbf{o}$이고, $P$가 좌표를 갖는 점이면 (나)에 의해 $P + (-P) = \mathbf{o}$이다. $-P$도 점이고 $-(-P) = P$이므로(점 항목의 (1)) 같은 까닭으로 $(-P) + P = \mathbf{o}$이다.

교환법칙을 보인다. $P$나 $Q$가 $\mathbf{o}$이면 (가)에 의해 양쪽이 같다. $Q = -P$이면 $P = -Q$이고 양쪽이 $\mathbf{o}$이다. 둘 다 좌표를 갖고 $Q \ne -P$이면 기울기 보조정리의 (3)에 의해 $P$와 $Q$를 바꾸어도 $x_3$, $y_3$이 그대로이므로 $P + Q = Q + P$이다.

**2의 증명.** $P = \mathbf{o}$이면 양쪽이 $-Q$이고, $Q = \mathbf{o}$이면 양쪽이 $-P$이다. $P$가 좌표를 갖고 $Q = -P$이면 왼쪽은 $-\mathbf{o} = \mathbf{o}$이고, 오른쪽은 $(-P) + P = \mathbf{o}$이다. 둘 다 좌표를 갖고 $Q \ne -P$이면 기울기 보조정리의 (3)에 의해 $-Q \ne -(-P)$이고 $(-P) + (-Q) = (x_3, -y_3) = -(P + Q)$이다.

**3의 증명.** $Q = -P$이면 (1)에 의해 $P + Q = \mathbf{o}$이다. 거꾸로 $P + Q = \mathbf{o}$라 하자. $P = \mathbf{o}$이면 $Q = P + Q = \mathbf{o} = -P$이고, $Q = \mathbf{o}$이면 $P = \mathbf{o}$이므로 $Q = -P$이다. 둘 다 좌표를 갖는 점이면, (다)의 합은 좌표를 갖는 점이라 $\mathbf{o}$가 아니므로 (나)의 경우이고 $Q = -P$이다.

**4의 증명.** $P$나 $Q$가 $\mathbf{o}$이면 $\varphi_*(\mathbf{o}) = \mathbf{o}$이므로 양쪽이 같다. $P$가 좌표를 갖고 $Q = -P$이면 점 항목의 (4)에 의해 $\varphi_*(Q) = -\varphi_*(P)$이므로 양쪽이 $\mathbf{o}$이다.

$P = (x_1, y_1)$, $Q = (x_2, y_2)$이고 $Q \ne -P$라 하자. $\varphi_*$는 단사이고 $\varphi_*(-P) = -\varphi_*(P)$이므로 $\varphi_*(Q) \ne -\varphi_*(P)$이다. $u, v \in F$이고 $v \ne 0$이면 $\varphi(v)\varphi(v^{-1}) = \varphi(1) = 1$이므로 $\varphi(v) \ne 0$이고 $\varphi\bigl(\frac{u}{v}\bigr) = \frac{\varphi(u)}{\varphi(v)}$이다. $v = x_2 - x_1$에 쓰면 $x_1 \ne x_2$일 때 $\varphi(x_1) \ne \varphi(x_2)$이고, $x_1 = x_2$이면 $\varphi(x_1) = \varphi(x_2)$이다. $\varphi$는 합과 곱을 지키고 정수배도 지키므로, 두 경우 모두
$$
\begin{aligned}
&\lambda\bigl(\varphi_*(P), \varphi_*(Q)\bigr) \\
&\quad = \varphi\bigl(\lambda(P, Q)\bigr)
\end{aligned}
$$
이다. $x_3$, $y_3$은 $\lambda$와 좌표의 합, 차, 곱이므로 $\varphi_*(P) + \varphi_*(Q)$의 좌표는 $\varphi(x_3)$, $\varphi(y_3)$이고, 이것은 $\varphi_*(P + Q)$이다.
:::

## 예시와 반례

:::example[유리수 위의 합 세 개]
[[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위의 타원곡선 $y^2 = x^3 - 4x + 1$에서($4 \cdot (-64) + 27 = -229 \ne 0$) $P = (0, 1)$, $Q = (2, 1)$이라 합시다. $\lambda(P, Q) = 0$이므로 $x_3 = -2$, $y_3 = -1$이고 $P + Q = (-2, -1)$입니다. 직선 $y = 1$ 위의 셋째 점 $(-2, 1)$을 뒤집은 것입니다.

$Q + Q$에서는 $\lambda = \frac{12 - 4}{2} = 4$이고 $x_3 = 16 - 4 = 12$, $y_3 = -1 - 4 \cdot 10 = -41$이므로 $Q + Q = (12, -41)$입니다($12^3 - 48 + 1 = 1681 = 41^2$). $P$와 $(0, -1)$의 합은 (나)에 의해 $\mathbf{o}$입니다.
:::

:::counterexample[셋째 점을 뒤집지 않는 연산]
$P$와 $Q$에 $-(P + Q)$를 대응시키는 이항연산, 곧 직선 위의 셋째 점을 뒤집지 않고 그대로 쓰는 연산을 봅시다. 이 연산에 항등원 $R$이 있다면 모든 점 $P$에서 $-(R + P) = P$입니다. $P = \mathbf{o}$로 두면 $-R = \mathbf{o}$이므로 $R = \mathbf{o}$이고, 그러면 모든 $P$에서 $-P = P$여야 합니다. 위의 곡선에서 $(0, 1)$과 $(0, -1)$은 다른 점이므로 이 연산에는 항등원이 없습니다.
:::

## 확인 질문

:::check[타원곡선 $y^2 = x^3 - 4x + 1$에서 $(2, 1) + (-2, 1)$을 두 가지 방법으로 구하라.]
정의로 계산하면 $\lambda = 0$, $x_3 = 0 - 2 + 2 = 0$, $y_3 = -1$이므로 합은 $(0, -1)$입니다. 그림으로 보면 직선 $y = 1$이 곡선과 만나는 점은 $x^3 - 4x = 0$에서 $x = 0, 2, -2$인 세 점이고, 두 점을 뺀 나머지 $(0, 1)$을 뒤집으면 $(0, -1)$입니다.
:::

:::check[$P + P = \mathbf{o}$인 좌표를 갖는 점 $P$는 어떤 점인가?]
(3)에 의해 $P + P = \mathbf{o}$인 것은 정확히 $P = -P$일 때이고, [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 (3)에 의해 좌표를 갖는 점에서는 $y$좌표가 $0$일 때입니다. 곧 $x^3 + ax + b$의 근 $c$로 만든 점 $(c, 0)$입니다. $y^2 = x^3 - 4x + 1$의 유리수점 $(0, 1)$, $(2, 1)$은 $y$좌표가 $0$이 아니므로 여기에 들지 않습니다.
:::
