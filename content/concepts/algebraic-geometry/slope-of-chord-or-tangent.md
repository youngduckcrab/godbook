---
title: 현과 접선의 기울기와 셋째 점
title_en: Slope of a Chord or Tangent and the Third Point
aliases: [현과 접선의 기울기, 두 점의 기울기, chord and tangent, slope of a chord, slope of a tangent, third point of intersection]
kind: lemma
field: algebraic-geometry
msc: ["11G05", "14H52"]
level: undergrad
proof: full
summary: 타원곡선의 좌표를 갖는 두 점 P₁, P₂ 가 서로 부호가 반대가 아니면 기울기 λ(P₁, P₂) 를 정한다. 두 점이 다르면 두 점을 지나는 직선의 기울기이고, 같으면 그 점에서의 접선의 기울기이다. 그 직선이 곡선과 만나는 셋째 점의 좌표를 적고, 셋째 점의 부호를 바꾼 것도 곡선의 점임을 보인다.
requires: [field, polynomial-ring, elliptic-curve, points-of-an-elliptic-curve, line-and-elliptic-curve, multiple-roots-and-derivative, rational-numbers-field]
sources:
  - ref: zwegers-group-law
    loc: "1절 Introduction and statement of results, Lemma 1.1 (p.1); 2절 Proof of Lemma 1.1 and Theorem 1.5, 첫 문단 (p.2); 3절 Proof of Theorem 1.4, Lemma 3.1 (b) 의 증명 (p.4); 4절 Geometric interpretation, 첫 문단 (p.5)"
    checked: original
    note: "기울기의 두 식과 x₃, y₃ 의 식은 Lemma 1.1 의 것이고, 출처의 α(P₁, P₂) 가 이 항목의 λ(P₁, P₂) 이다. 출처는 y₃ 의 두 식 −y₁ − α(x₃ − x₁) 과 −y₂ − α(x₃ − x₂) 를 함께 적고, 증명 끝에서 (1)의 다항식의 등식을 적는다. 이 항목은 직선 위의 두 근에서 셋째 근을 구하는 계산을 앞 항목에서 가져온다. (3)의 부호를 바꾼 두 점의 기울기는 Lemma 3.1 (b) 의 증명에 있다. (4)에서 두 점이 같은 경우는 출처 4절이 K = R 에서 접한다는 성질이 직선을 하나로 정한다고 적는 것과 같은 내용이고, 이 항목은 아무 체에서 중근으로 진술한다."
  - ref: stein-elementary-number-theory
    loc: "6.2절 The Group Structure on an Elliptic Curve, Algorithm 6.2.1 의 3, 4단계와 그 뒤의 문장 (p.126)"
    checked: original
    note: "출처는 P₁ = P₂ 이면 λ = (3x₁² + a)/(2y₁), 아니면 λ = (y₁ − y₂)/(x₁ − x₂) 로 두고 ν = y₁ − λx₁ 로 쓴다. 결과의 y좌표 −λx₃ − ν 는 이 항목의 y₃ 과 같다. 출처는 P₁ = P₂ 이면 앞 단계에서 끝나지 않았으므로 y₁ 이 0 이 아니라고 적는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$가 표수가 $2$도 $3$도 아닌 [[field|체]]이고 $(a, b)$가 $F$ 위의 [[elliptic-curve|타원곡선]]이라 하자. 원소 앞의 정수와 분수는 그 항목의 표기이고, $E_{a,b}(F)$와 좌표를 갖는 점, $-P$는 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것이다. $P_1 = (x_1, y_1)$과 $P_2 = (x_2, y_2)$가 $E_{a,b}(F)$의 좌표를 갖는 점이고
$$
P_2 \ne -P_1
$$
이라 하자. $x_1 = x_2$이면 $P_2 = P_1$이고 $y_1 \ne 0$이다. 따라서 $F$의 원소
$$
\lambda(P_1, P_2) =
\begin{cases}
\dfrac{y_2 - y_1}{x_2 - x_1} & (x_1 \ne x_2) \\[2ex]
\dfrac{3x_1^2 + a}{2y_1} & (x_1 = x_2)
\end{cases}
$$
가 정해진다. 이것을 $P_1$과 $P_2$의 **기울기**(slope)라 한다. $\lambda = \lambda(P_1, P_2)$라 하고
$$
\begin{aligned}
x_3 &= \lambda^2 - x_1 - x_2, \\
y_3 &= -y_1 - \lambda(x_3 - x_1)
\end{aligned}
$$
이라 하자. 다음이 성립한다.

1. (직선과 세 근) $y_2 = y_1 + \lambda(x_2 - x_1)$이고, [[polynomial-ring|다항식환]] $F[X]$에서
   $$
   \begin{aligned}
   &X^3 + aX + b \\
   &\qquad - \bigl(y_1 + \lambda(X - x_1)\bigr)^2 \\
   &\ = (X - x_1)(X - x_2)(X - x_3)
   \end{aligned}
   $$
   이다.
2. (셋째 점) $(x_3, y_3)$은 $E_{a,b}(F)$의 점이고, $y_3 = -y_2 - \lambda(x_3 - x_2)$이다. 직선의 식 $y_1 + \lambda(X - x_1)$에 $x_3$을 대입한 값은 $-y_3$이다. 곧 직선 위의 셋째 점은 $(x_3, -y_3) = -(x_3, y_3)$이다.
3. (순서와 부호) $P_1 \ne -P_2$이고 $\lambda(P_2, P_1) = \lambda(P_1, P_2)$이며, $P_1$과 $P_2$를 바꾸어도 $x_3$, $y_3$은 그대로이다. $-P_2 \ne -(-P_1)$이고 $\lambda(-P_1, -P_2) = -\lambda(P_1, P_2)$이며, $P_1$, $P_2$를 $-P_1$, $-P_2$로 바꾸면 $x_3$은 그대로이고 $y_3$은 $-y_3$으로 바뀐다.
4. (기울기는 하나뿐) $\mu, \nu \in F$가 $y_1 = \mu x_1 + \nu$, $y_2 = \mu x_2 + \nu$를 만족한다고 하자. $x_1 = x_2$일 때는 $x_1$이 $X^3 + aX + b - (\mu X + \nu)^2$의 [[multiple-roots-and-derivative|중근]]이라고도 하자. 그러면 $\mu = \lambda(P_1, P_2)$이고 $\nu = y_1 - \lambda x_1$이다.
:::

:::english
Let $F$ be a field whose characteristic is neither $2$ nor $3$, and let $(a, b)$ be an elliptic curve over $F$. Let $P_1 = (x_1, y_1)$ and $P_2 = (x_2, y_2)$ be points of $E_{a,b}(F)$ with coordinates such that
$$
P_2 \ne -P_1.
$$
If $x_1 = x_2$, then $P_2 = P_1$ and $y_1 \ne 0$. Hence the element
$$
\lambda(P_1, P_2) =
\begin{cases}
\dfrac{y_2 - y_1}{x_2 - x_1} & (x_1 \ne x_2) \\[2ex]
\dfrac{3x_1^2 + a}{2y_1} & (x_1 = x_2)
\end{cases}
$$
of $F$ is defined. It is called the **slope** of $P_1$ and $P_2$. Write $\lambda = \lambda(P_1, P_2)$ and put
$$
\begin{aligned}
x_3 &= \lambda^2 - x_1 - x_2, \\
y_3 &= -y_1 - \lambda(x_3 - x_1).
\end{aligned}
$$
Then the following hold.

1. (The line and the three roots) $y_2 = y_1 + \lambda(x_2 - x_1)$, and in the polynomial ring $F[X]$
   $$
   \begin{aligned}
   &X^3 + aX + b \\
   &\qquad - \bigl(y_1 + \lambda(X - x_1)\bigr)^2 \\
   &\ = (X - x_1)(X - x_2)(X - x_3).
   \end{aligned}
   $$
2. (The third point) $(x_3, y_3)$ is a point of $E_{a,b}(F)$, and $y_3 = -y_2 - \lambda(x_3 - x_2)$. The value of the line $y_1 + \lambda(X - x_1)$ at $x_3$ is $-y_3$. That is, the third point on the line is $(x_3, -y_3) = -(x_3, y_3)$.
3. (Order and sign) $P_1 \ne -P_2$ and $\lambda(P_2, P_1) = \lambda(P_1, P_2)$, and exchanging $P_1$ and $P_2$ leaves $x_3$ and $y_3$ unchanged. Also $-P_2 \ne -(-P_1)$ and $\lambda(-P_1, -P_2) = -\lambda(P_1, P_2)$, and replacing $P_1$, $P_2$ by $-P_1$, $-P_2$ leaves $x_3$ unchanged and turns $y_3$ into $-y_3$.
4. (The slope is unique) Suppose that $\mu, \nu \in F$ satisfy $y_1 = \mu x_1 + \nu$ and $y_2 = \mu x_2 + \nu$, and, when $x_1 = x_2$, that $x_1$ is also a multiple root of $X^3 + aX + b - (\mu X + \nu)^2$. Then $\mu = \lambda(P_1, P_2)$ and $\nu = y_1 - \lambda x_1$.
:::

## 직관

두 사람이 줄자의 양 끝을 잡으면 줄자의 방향이 정해집니다. 두 점이 다르면 두 점을 지나는 직선, 곧 현의 방향이 $\frac{y_2 - y_1}{x_2 - x_1}$입니다. 두 점이 한자리에 겹치면 이 식은 $0$으로 나누는 꼴이 되어 쓸 수 없고, 그 자리에서 곡선에 접하는 직선의 방향을 대신 씁니다. [[line-and-elliptic-curve|직선과 타원곡선이 만나는 점]]의 (3)에 따르면 그 방향이 $\frac{3x_1^2 + a}{2y_1}$입니다.

두 식을 $\lambda(P_1, P_2)$라는 기호 하나로 묶는 까닭은 (1)에 있습니다. 어느 경우이든 직선을 방정식에 넣은 삼차식이 $(X - x_1)(X - x_2)(X - x_3)$으로 똑같이 인수분해됩니다. 그래서 뒤의 계산에서 두 점이 겹치는지를 묻지 않아도 되는 곳이 많습니다.

빠진 경우는 $P_2 = -P_1$뿐입니다. 이때 두 점을 지나는 직선은 세로로 서 있거나($y_1 \ne 0$), 겹친 점에서 접하는 방향이 세로입니다($y_1 = 0$). 세로 직선에는 기울기가 없습니다. $y_3$에 붙은 음의 부호는 직선 위의 셋째 점을 가로축에 대해 뒤집는다는 뜻입니다. 왜 뒤집는지는 덧셈을 정의할 때 드러납니다.

## 증명

:::idea
직선의 식을 $\lambda X + \nu$로 고쳐 쓰면 $x_1$, $x_2$가 앞 항목의 "두 근"의 조건을 만족한다. 다르면 두 점이 직선 위에 있어서, 같으면 기울기가 접선의 것이어서 그렇다.
:::

:::hint
$\nu = y_1 - \lambda x_1$로 두고 [[line-and-elliptic-curve|직선과 타원곡선이 만나는 점]]의 (2)를 쓸 수 있는지 두 경우로 나누어 확인해 보라.
:::

:::proof
"직선 보조정리"는 [[line-and-elliptic-curve|직선과 타원곡선이 만나는 점]]을, "점 항목"은 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]을 뜻한다.

**기울기가 정해진다.** $x_1 = x_2$이면 점 항목의 (2)에 의해 $P_2 = P_1$이거나 $P_2 = -P_1$이다. 가정에 의해 $P_2 = P_1$이고, 따라서 $P_1 \ne -P_1$이다. 점 항목의 (3)에 의해 $y_1 \ne 0$이고, [[elliptic-curve|타원곡선의 방정식]]의 (1)에 의해 $2y_1 \ne 0$이다. $x_1 \ne x_2$이면 $x_2 - x_1 \ne 0$이다. 그러므로 두 경우 모두 분모가 $0$이 아니다.

**1의 증명.** $x_1 \ne x_2$이면 $\lambda(x_2 - x_1) = y_2 - y_1$이고, $x_1 = x_2$이면 $P_2 = P_1$이므로 $y_2 = y_1$이다. 두 경우 모두 $y_2 = y_1 + \lambda(x_2 - x_1)$이다.

$\nu = y_1 - \lambda x_1$이라 하고 $h = X^3 + aX + b - (\lambda X + \nu)^2$이라 하자. $\lambda X + \nu = y_1 + \lambda(X - x_1)$이므로 $h$는 (1)의 왼쪽이고, $y_1 = \lambda x_1 + \nu$, $y_2 = \lambda x_2 + \nu$이다. $x_1 \ne x_2$이면 $P_1$, $P_2$가 점이므로 직선 보조정리의 (1)에 의해 $x_1$과 $x_2$는 둘 다 $h$의 근이다. $x_1 = x_2$이면 $y_1 \ne 0$이고 $\lambda = \frac{3x_1^2 + a}{2y_1}$이므로 직선 보조정리의 (3)에 의해 $x_1$은 $h$의 중근이다. 따라서 두 경우 모두 직선 보조정리의 (2)를 쓸 수 있고, $\lambda^2 - x_1 - x_2 = x_3$이므로 (1)의 등식을 얻는다.

**2의 증명.** $x_3$에서 직선의 값은 $\lambda x_3 + \nu = y_1 + \lambda(x_3 - x_1) = -y_3$이다. 직선 보조정리의 (2)에 의해 $(x_3, -y_3)$은 점이고, 점 항목의 (1)에 의해 $(x_3, y_3) = -(x_3, -y_3)$도 점이다. 또 (1)의 첫 등식에 의해
$$
\begin{aligned}
-y_3 &= y_1 + \lambda(x_3 - x_1) \\
&= y_1 + \lambda(x_2 - x_1) + \lambda(x_3 - x_2) \\
&= y_2 + \lambda(x_3 - x_2)
\end{aligned}
$$
이다.

**3의 증명.** $P_1 = -P_2$이면 점 항목의 (1)에 의해 $-P_1 = P_2$가 되어 가정에 어긋난다. 따라서 $P_1 \ne -P_2$이고 $\lambda(P_2, P_1)$이 정해진다. $x_1 \ne x_2$이면 $\frac{y_1 - y_2}{x_1 - x_2} = \frac{y_2 - y_1}{x_2 - x_1}$이고, $x_1 = x_2$이면 $P_1 = P_2$이므로 두 기울기는 같다. $\lambda^2 - x_2 - x_1 = x_3$이고, (2)에 의해 $-y_2 - \lambda(x_3 - x_2) = y_3$이므로 셋째 점의 좌표도 그대로이다.

$-P_1 = (x_1, -y_1)$, $-P_2 = (x_2, -y_2)$이다. $-P_2 = -(-P_1) = P_1$이면 $P_2 = -P_1$이 되므로 $-P_2 \ne -(-P_1)$이다. $x$좌표는 그대로이고 두 식의 분자 $y_2 - y_1$이나 분모 $2y_1$의 부호만 바뀌므로 $\lambda(-P_1, -P_2) = -\lambda$이다. $(-\lambda)^2 = \lambda^2$이므로 $x_3$은 그대로이고, 새 $y$좌표는 $-(-y_1) - (-\lambda)(x_3 - x_1) = y_1 + \lambda(x_3 - x_1) = -y_3$이다.

**4의 증명.** $x_1 \ne x_2$이면 두 식을 빼서 $y_2 - y_1 = \mu(x_2 - x_1)$을 얻고, $\mu = \frac{y_2 - y_1}{x_2 - x_1} = \lambda$이다. $x_1 = x_2$이면 $y_1 \ne 0$이고 $x_1$이 $X^3 + aX + b - (\mu X + \nu)^2$의 중근이므로 직선 보조정리의 (3)에 의해 $\mu = \frac{3x_1^2 + a}{2y_1} = \lambda$이다. 두 경우 모두 $\nu = y_1 - \mu x_1 = y_1 - \lambda x_1$이다.
:::

## 예시와 반례

:::example[현과 접선의 계산]
[[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위의 타원곡선 $y^2 = x^3 - 7x + 10$에서 봅니다($4 \cdot (-343) + 27 \cdot 100 = 1328 \ne 0$). $P_1 = (1, 2)$, $P_2 = (2, 2)$이면 $\lambda = \frac{2 - 2}{2 - 1} = 0$이고 $x_3 = 0 - 1 - 2 = -3$, $y_3 = -2$입니다. 직선 $y = 2$ 위의 셋째 점은 $(-3, 2)$이고, 부호를 바꾼 $(-3, -2)$도 점입니다($-27 + 21 + 10 = 4$).

두 점이 모두 $(1, 2)$이면 $\lambda = \frac{3 - 7}{4} = -1$이고 $x_3 = 1 - 1 - 1 = -1$, $y_3 = -2 + (-1 - 1) = -4$입니다. 접선 $y = 3 - x$ 위의 셋째 점은 $(-1, 4)$이고, 등식 (1)은
$$
\begin{aligned}
&X^3 - 7X + 10 - (3 - X)^2 \\
&\quad = (X - 1)^2(X + 1)
\end{aligned}
$$
입니다.
:::

:::counterexample[두 점의 부호가 반대일 때]
같은 곡선에서 $P_1 = (1, 2)$, $P_2 = (1, -2)$이면 $P_2 = -P_1$입니다. 두 점의 $x$좌표가 같지만 $P_2 \ne P_1$이므로 첫째 식은 분모가 $0$이고, 둘째 식 $\frac{3x_1^2 + a}{2y_1}$은 $P_1$을 넣으면 $-1$, $P_2$를 넣으면 $1$이 되어 값이 하나로 정해지지 않습니다. 두 점을 함께 지나는 $y = \mu x + \nu$ 꼴의 직선도 없습니다. $\mu + \nu$가 $2$이면서 $-2$일 수는 없기 때문입니다.
:::

## 확인 질문

:::check[타원곡선 $y^2 = x^3 - 7x + 10$의 점 $(-1, 4)$와 $(2, 2)$의 기울기와 $(x_3, y_3)$을 구하라.]
$x$좌표가 다르므로 $\lambda = \frac{2 - 4}{2 + 1} = -\frac{2}{3}$입니다. $x_3 = \frac{4}{9} + 1 - 2 = -\frac{5}{9}$이고
$$
\begin{aligned}
y_3 &= -4 + \tfrac{2}{3}\bigl(-\tfrac{5}{9} + 1\bigr) \\[1ex]
&= -4 + \tfrac{8}{27} = -\tfrac{100}{27}
\end{aligned}
$$
입니다. $y_3^2 = \frac{10000}{729}$이고 $x_3^3 - 7x_3 + 10 = \frac{-125 + 2835 + 7290}{729} = \frac{10000}{729}$으로 확인됩니다.
:::

:::check[$P_1 = P_2 = P$이고 $\lambda(P, P)^2 = 3x$이면($x$는 $P$의 $x$좌표) 접선 위의 셋째 점은 어디인가?]
$x_3 = \lambda^2 - 2x = x$이므로 $(x_3, y_3)$의 $y$좌표는 $-y - \lambda \cdot 0 = -y$입니다. 직선 위의 셋째 점은 $-(x_3, y_3) = P$입니다. 접선이 $P$에서만 만나고 삼차식이 $(X - x)^3$이 되는 경우입니다. 타원곡선 $y^2 = x^3 + 1$의 점 $(0, 1)$에서 $\lambda = 0$이므로 실제로 이런 일이 일어납니다.
:::
