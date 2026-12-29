---
title: 방향각
title_en: Directed Angles
aliases: [방향이 있는 각, dang_O(A B), 두 점 사이의 방향각, 2π 의 배수를 무시한 각, directed angle, oriented angle, angle modulo a full turn]
kind: definition
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "점 O 에서 A 를 향한 반직선을 시계 반대 방향으로 얼마나 돌리면 B 를 향한 반직선이 되는지를 (B − O)/(A − O)의 편각으로 정의한다. 한 바퀴를 더 돌아도 같은 자리이므로 방향각은 수 하나가 아니라 2π 의 배수만큼씩 떨어진 실수 전체의 집합이고, 그 덕분에 이어서 도는 각을 경우를 나누지 않고 더할 수 있다."
requires: [real-number-arithmetic, order-properties-of-reals, complex-field, complex-conjugate, modulus-of-complex-number, cosine-and-sine, periodicity-of-trigonometric-functions, unit-circle-parametrization, addition-law-of-complex-exponential, polar-form, plane-dot-and-cross, segments-and-rays-in-the-plane, equations-of-a-line-in-the-plane]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "1 Preliminaries, G Angles, H Reals modulo 2·π, p.13–15, 1.13 Exercise, p.15; 2 Axioms, A The axioms, III, p.19"
    checked: original
    note: "출처는 각의 크기를 (−π, π] 안의 수 하나로 두고, 2π 의 배수만큼 다른 두 수를 ≡ 로 잇는다. 공리 III(b)가 이어서 도는 각의 덧셈 (2)이고, III(a)가 각마다 반직선이 하나라는 (6)이다. 출처에서는 공리이고 이 항목에서는 편각의 성질로 증명한다. 이 항목은 기호 ≡ 를 쓰지 않고 방향각을 실수의 집합으로 둔다. 1.13 은 2·α ≡ 0 인 것이 α ≡ 0 이거나 α ≡ π 일 때라는 연습문제로, (8)의 (iii)에서 두 배 한 각을 π 의 배수로 옮기는 것과 같은 계산이다."
  - ref: petrunin-euclidean-plane
    loc: "2 Axioms, C A zero angle, 2.4 Proposition, 2.5 Exercise, 2.6 Proposition, p.20, D A straight angle, 2.7 Theorem, p.20–21, 2.9 Exercise, p.21, 2.10 Exercise, p.22, E Vertical angles, 2.12 Proposition, p.22"
    checked: original
    note: "2.6 은 뒤집으면 부호가 바뀐다는 (3), 2.4 와 2.5 와 2.7 은 0 과 π 가 되는 경우 (5), 2.12 는 맞꼭지각 (7)이다. 2.10 은 두 배 한 각이 같은 것과 세 점이 한 직선 위에 있는 것이 같다는 (8)의 (iii)이고, 2.9 는 그 특별한 경우이다. 출처의 2.7 의 증명은 합동 공리를 쓴다."
  - ref: petrunin-euclidean-plane
    loc: "18 Complex coordinates, E Argument and polar coordinates, 식 ➏, p.149"
    checked: original
    note: "출처는 각의 크기가 좌표의 차의 몫의 편각이라는 식을 적는다. 이 항목은 그 식을 정의로 삼는다."
  - ref: mathlib4-euclidean-geometry
    loc: "EuclideanGeometry.oangle_add, oangle_rev, oangle_eq_pi_iff_sbtw, Mathlib/Geometry/Euclidean/Angle/Oriented/Affine.lean:321, 165, 555"
    checked: original
    note: "형식 증명도 방향각의 값을 2π 의 배수를 무시한 실수로 둔다. 가리킨 정리는 차례로 (2), (3), (5)의 둘째 문장이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 반직선, 맞은편 반직선, "사이에 있다", "한 직선 위에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], $\operatorname{dot}$과 $\operatorname{crs}$는 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], 직선의 방향수 $\operatorname{dn}$은 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]]의 것이다. $0$이 아닌 복소수 $z$의 편각 전체의 집합 $\arg z = \{\theta \in \mathbb{R} : z = |z|\exp(i\theta)\}$는 [[polar-form|극형식과 편각]], 코사인과 사인은 [[cosine-and-sine|코사인과 사인]], $2\pi\mathbb{Z}$와 $\pi\mathbb{Z}$는 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 것이고, $\theta_0 + 2\pi\mathbb{Z} = \{\theta_0 + 2\pi k : k \in \mathbb{Z}\}$이다. 복소수가 올 자리에 쓴 실수는 허수부가 $0$인 복소수로 읽는다.

**방향각.** $O$, $A$, $B$가 평면의 점이고 $A \ne O$, $B \ne O$라 하자. 실수의 집합
$$
\operatorname{dang}_O(A, B) = \arg \frac{B - O}{A - O}
$$
를 $O$에서 본 $A$에서 $B$로의 **방향각**(directed angle)이라 한다. $A = B$여도 된다.

다음이 성립한다. $A$, $B$, $C$, $A'$, $B'$은 모두 $O$와 다른 점이고 $\theta$, $\varphi$는 실수이다.

1. (뜻과 셈하는 식)
   - (i) $\theta \in \operatorname{dang}_O(A, B)$인 것은 정확히 $B - O = r\exp(i\theta)(A - O)$인 양의 실수 $r$이 있을 때이다. 이때 $r = |B - O|/|A - O|$이다. $\theta \in \operatorname{dang}_O(A, B)$이면 $\operatorname{dang}_O(A, B) = \theta + 2\pi\mathbb{Z}$이다.
   - (ii) $\theta \in \operatorname{dang}_O(A, B)$인 것은 정확히 다음 두 식이 함께 성립할 때이다.
     $$
     \begin{aligned}
     &\cos\theta \\
     &\quad = \frac{\operatorname{dot}(A - O, B - O)}{|A - O|\,|B - O|}, \\
     &\sin\theta \\
     &\quad = \frac{\operatorname{crs}(A - O, B - O)}{|A - O|\,|B - O|}
     \end{aligned}
     $$
2. (**이어서 돌기**) $\theta \in \operatorname{dang}_O(A, B)$이고 $\varphi \in \operatorname{dang}_O(B, C)$이면 $\theta + \varphi \in \operatorname{dang}_O(A, C)$이다.
3. (뒤집기) $\theta \in \operatorname{dang}_O(A, B)$이면 $-\theta \in \operatorname{dang}_O(B, A)$이다.
4. (반직선만으로 정해진다) $A'$이 반직선 $OA$ 위에 있고 $B'$이 반직선 $OB$ 위에 있으면 $\operatorname{dang}_O(A', B') = \operatorname{dang}_O(A, B)$이다.
5. ($0$과 $\pi$) $0 \in \operatorname{dang}_O(A, B)$인 것은 정확히 반직선 $OA$와 반직선 $OB$가 같을 때이다. $\pi \in \operatorname{dang}_O(A, B)$인 것은 정확히 $O$가 $A$와 $B$ 사이에 있을 때이다.
6. (각마다 반직선 하나) $A$와 $\theta$가 주어지면, $\theta \in \operatorname{dang}_O(A, B)$인 점 $B$ 전체는 반직선 $\{O + r\exp(i\theta)(A - O) : r \ge 0\}$에서 $O$를 뺀 것이다.
7. (맞꼭지각) $O$가 $B$와 $B'$ 사이에 있고 $\theta \in \operatorname{dang}_O(A, B)$이면 $\theta + \pi \in \operatorname{dang}_O(A, B')$이다. $O$가 $A$와 $A'$ 사이에도 있으면 $\operatorname{dang}_O(A', B') = \operatorname{dang}_O(A, B)$이다.
8. (**두 배 한 각과 직선**) $\theta \in \operatorname{dang}_O(A, B)$라 하자.
   - (i) $x = \dfrac{B - O}{A - O}$이면 $\dfrac{x}{\overline{x}} = \exp(2i\theta)$이다.
   - (ii) $\ell$이 직선 $OA$, $m$이 직선 $OB$이면 $\exp(2i\theta) = \operatorname{dn}(m)/\operatorname{dn}(\ell)$이다. 따라서 $\exp(2i\theta)$는 두 직선만으로 정해진다.
   - (iii) $\varphi \in \operatorname{dang}_O(A, C)$라 하자. $O$, $B$, $C$가 한 직선 위에 있는 것은 정확히 $\varphi - \theta \in \pi\mathbb{Z}$일 때이고, 정확히 $\exp(2i\varphi) = \exp(2i\theta)$일 때이다.
:::

:::english
Points of the plane, rays, opposite rays, "between" and "collinear" are as in "Segments and Rays in the Plane", $\operatorname{dot}$ and $\operatorname{crs}$ as in "The Dot and Cross Forms of Two Complex Numbers", and the direction number $\operatorname{dn}$ of a line as in "Three Equations of a Line in the Plane". For a nonzero complex number $z$ the set $\arg z = \{\theta \in \mathbb{R} : z = |z|\exp(i\theta)\}$ of all its arguments is as in "Polar Form and Argument", $2\pi\mathbb{Z}$ and $\pi\mathbb{Z}$ are as in "Periodicity of the Trigonometric Functions", and $\theta_0 + 2\pi\mathbb{Z} = \{\theta_0 + 2\pi k : k \in \mathbb{Z}\}$. A real number written where a complex number is expected is read as the complex number with imaginary part $0$.

**Directed angle.** Let $O$, $A$, $B$ be points of the plane with $A \ne O$ and $B \ne O$. The set of real numbers
$$
\operatorname{dang}_O(A, B) = \arg \frac{B - O}{A - O}
$$
is called the **directed angle** from $A$ to $B$ seen from $O$. The points $A$ and $B$ may be equal.

The following hold, where $A$, $B$, $C$, $A'$, $B'$ are points different from $O$ and $\theta$, $\varphi$ are real numbers.

1. (Meaning and formulas)
   - (i) $\theta \in \operatorname{dang}_O(A, B)$ exactly when there is a positive real number $r$ with $B - O = r\exp(i\theta)(A - O)$. In that case $r = |B - O|/|A - O|$. If $\theta \in \operatorname{dang}_O(A, B)$, then $\operatorname{dang}_O(A, B) = \theta + 2\pi\mathbb{Z}$.
   - (ii) $\theta \in \operatorname{dang}_O(A, B)$ exactly when the following two equations both hold.
     $$
     \begin{aligned}
     &\cos\theta \\
     &\quad = \frac{\operatorname{dot}(A - O, B - O)}{|A - O|\,|B - O|}, \\
     &\sin\theta \\
     &\quad = \frac{\operatorname{crs}(A - O, B - O)}{|A - O|\,|B - O|}
     \end{aligned}
     $$
2. (**Turning in succession**) If $\theta \in \operatorname{dang}_O(A, B)$ and $\varphi \in \operatorname{dang}_O(B, C)$, then $\theta + \varphi \in \operatorname{dang}_O(A, C)$.
3. (Reversal) If $\theta \in \operatorname{dang}_O(A, B)$, then $-\theta \in \operatorname{dang}_O(B, A)$.
4. (Only the rays matter) If $A'$ is on the ray $OA$ and $B'$ is on the ray $OB$, then $\operatorname{dang}_O(A', B') = \operatorname{dang}_O(A, B)$.
5. ($0$ and $\pi$) $0 \in \operatorname{dang}_O(A, B)$ exactly when the rays $OA$ and $OB$ are equal. $\pi \in \operatorname{dang}_O(A, B)$ exactly when $O$ is between $A$ and $B$.
6. (One ray for each angle) Given $A$ and $\theta$, the set of all points $B$ with $\theta \in \operatorname{dang}_O(A, B)$ is the ray $\{O + r\exp(i\theta)(A - O) : r \ge 0\}$ with $O$ removed.
7. (Vertical angles) If $O$ is between $B$ and $B'$ and $\theta \in \operatorname{dang}_O(A, B)$, then $\theta + \pi \in \operatorname{dang}_O(A, B')$. If $O$ is also between $A$ and $A'$, then $\operatorname{dang}_O(A', B') = \operatorname{dang}_O(A, B)$.
8. (**Doubled angles and lines**) Let $\theta \in \operatorname{dang}_O(A, B)$.
   - (i) If $x = \dfrac{B - O}{A - O}$, then $\dfrac{x}{\overline{x}} = \exp(2i\theta)$.
   - (ii) If $\ell$ is the line $OA$ and $m$ is the line $OB$, then $\exp(2i\theta) = \operatorname{dn}(m)/\operatorname{dn}(\ell)$. Hence $\exp(2i\theta)$ is determined by the two lines alone.
   - (iii) Let $\varphi \in \operatorname{dang}_O(A, C)$. The points $O$, $B$, $C$ are collinear exactly when $\varphi - \theta \in \pi\mathbb{Z}$, and exactly when $\exp(2i\varphi) = \exp(2i\theta)$.
:::

## 직관

시계의 중심에 서서 $A$를 바라보다가 $B$ 쪽으로 몸을 돌린다고 생각해 봅시다. 얼마나 돌았는지를 시계 반대 방향이면 양수, 시계 방향이면 음수로 적은 것이 방향각입니다. 여기서 한 바퀴는 $2\pi$이고, 학교에서 쓰는 도로 바꾸면 $\pi$는 180도, $\pi/2$는 90도입니다.

왼쪽으로 90도 돌아도 되고 오른쪽으로 270도 돌아도 되고, 한 바퀴를 더 돌고 90도를 가도 됩니다. 셋 다 같은 곳을 바라보며 끝납니다. 그래서 방향각은 수 하나가 아니라 $\pi/2$, $-3\pi/2$, $5\pi/2$처럼 한 바퀴씩 차이 나는 수를 모두 모은 집합입니다. 수를 하나로 정하려 하면 "합이 한 바퀴를 넘으면 한 바퀴를 뺀다"는 단서가 식마다 붙지만, 모아 두면 (2)처럼 단서 없이 더할 수 있습니다.

나눗셈이 각을 재는 까닭은 복소수의 곱셈이 회전이기 때문입니다. $O = 0$이라 합시다. $A$에 $\exp(i\theta)$를 곱하면 $\theta$만큼 돌아가고, 양의 실수 $r$을 곱하면 길이만 바뀝니다. 그러므로 $B/A = r\exp(i\theta)$는 "$A$를 $\theta$만큼 돌리고 $r$배 하면 $B$가 된다"는 말입니다.

(8)은 반직선 대신 직선만 알 때를 위한 것입니다. 직선은 어느 쪽을 앞으로 볼지 정해 주지 않으므로 각이 $\pi$만큼 어긋날 수 있습니다. 그러나 각을 두 배 하면 그 어긋남이 $2\pi$, 곧 한 바퀴가 되어 사라집니다.

## 증명

:::idea
모두 몫 $\frac{B - O}{A - O}$의 계산이다. 이어서 돌기는 $\frac{B - O}{A - O} \cdot \frac{C - O}{B - O} = \frac{C - O}{A - O}$이고, 뒤집기는 역수이다. 편각이 곱에서 더해지고 역수에서 부호가 바뀐다는 것은 이미 안다.
:::

:::hint[(5)]
몫이 어떤 수일 때 편각의 집합에 $0$이 들어 있는가? $\pi$는 언제 들어 있는가?
:::

:::hint[(8)의 (iii)]
$O$, $B$, $C$가 한 직선 위에 있으면 $C$는 반직선 $OB$ 위에 있거나 $O$가 $B$와 $C$ 사이에 있다.
:::

:::proof
아래에서 "꼴 (8)" 등은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], "선분 (4)" 등은 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], "극형식 (2)" 등은 [[polar-form|극형식과 편각]]의 번호이다. $a = A - O$, $b = B - O$, $c = C - O$로 두면 셋 다 $0$이 아니고 $\operatorname{dang}_O(A, B) = \arg(b/a)$이다.

**1의 증명.** (i) $\theta \in \arg(b/a)$이면 $b/a = |b/a|\exp(i\theta)$이고 $|b/a| = |b|/|a|$이므로 $r = |b|/|a|$로 식이 성립한다. 거꾸로 $r > 0$이고 $b = r\exp(i\theta)a$이면 $b/a = r\exp(i\theta)$이고, 극형식 (3)에 의해 $\theta \in \arg(b/a)$이며 $r = |b/a|$이다. 마지막 문장은 극형식 (2)이다.

(ii) 극형식 (4)에 의해 $\theta \in \arg(b/a)$인 것은 정확히 $\cos\theta = \operatorname{Re}(b/a)/|b/a|$이고 $\sin\theta = \operatorname{Im}(b/a)/|b/a|$일 때이다. 꼴 (8)에 의해 $\operatorname{Re}(b/a) = \operatorname{dot}(a, b)/|a|^2$이고 $\operatorname{Im}(b/a) = \operatorname{crs}(a, b)/|a|^2$이다. 이것을 $|b/a| = |b|/|a|$로 나누면 진술의 두 식이 된다.

**2의 증명.** $\frac{b}{a} \cdot \frac{c}{b} = \frac{c}{a}$이므로 극형식 (5)에 의해 $\theta + \varphi \in \arg(c/a)$이다.

**3의 증명.** $a/b$는 $b/a$의 역수이므로 극형식 (5)에 의해 $-\theta \in \arg(a/b)$이다.

**4의 증명.** $A'$, $B'$은 $O$와 다르므로 선분 (4)에 의해 $A' - O = sa$, $B' - O = tb$인 양의 실수 $s$, $t$가 있다. 따라서 $b/a$에 양의 실수 $t/s$를 곱한 것이 $(B' - O)/(A' - O)$이다. 양의 실수를 곱해도 $\exp(i\theta)$는 그대로이므로 (1)의 (i)에 의해 두 방향각은 같은 집합이다.

**5의 증명.** $\exp(0) = 1$이므로 (1)의 (i)에 의해 $0 \in \operatorname{dang}_O(A, B)$인 것은 정확히 $b = ra$인 $r > 0$이 있을 때이다. 선분 (4)에 의해 이것은 두 반직선이 같다는 말이다. 또 $\exp(i\pi) = -1$이므로([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)) $\pi \in \operatorname{dang}_O(A, B)$인 것은 정확히 $b = -ra$인 $r > 0$이 있을 때이다. 선분 (7)의 (ii)에 의해 이것은 $O$가 $A$와 $B$ 사이에 있다는 말이다.

**6의 증명.** (1)의 (i)에 의해 그런 점 전체는 $\{O + r\exp(i\theta)a : r > 0\}$이다. $\exp(i\theta)a \ne 0$이므로 $E = O + \exp(i\theta)a$는 $O$와 다른 점이고, 진술의 집합은 반직선 $OE$이다. $r = 0$인 점은 $O$뿐이다.

**7의 증명.** (5)에 의해 $\pi \in \operatorname{dang}_O(B, B')$이므로 (2)에 의해 $\theta + \pi \in \operatorname{dang}_O(A, B')$이다. $O$가 $A$와 $A'$ 사이에도 있으면 $\pi \in \operatorname{dang}_O(A', A)$이므로 (2)를 한 번 더 써서 $\theta + 2\pi \in \operatorname{dang}_O(A', B')$이다. (1)의 (i)에 의해 $\operatorname{dang}_O(A', B') = \theta + 2\pi + 2\pi\mathbb{Z} = \theta + 2\pi\mathbb{Z}$이고 이것은 $\operatorname{dang}_O(A, B)$이다.

**8의 증명.** (i) $x = r\exp(i\theta)$, $r > 0$이면 극형식 (5)에 의해 $\overline{x} = r\exp(-i\theta)$이다. 따라서 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]에 의해 $x/\overline{x} = \exp(i\theta)\exp(i\theta) = \exp(2i\theta)$이다.

(ii) $a$는 $\ell$의 방향이고 $b$는 $m$의 방향이므로 $\operatorname{dn}(\ell) = a/\overline{a}$, $\operatorname{dn}(m) = b/\overline{b}$이다. 켤레는 몫을 몫으로 옮기므로
$$
\frac{x}{\overline{x}} = \frac{b}{a} \cdot \frac{\overline{a}}{\overline{b}} = \frac{\operatorname{dn}(m)}{\operatorname{dn}(\ell)}
$$
이다.

(iii) (3)과 (2)에 의해 $\varphi - \theta \in \operatorname{dang}_O(B, C)$이고, (1)의 (i)에 의해 $\operatorname{dang}_O(B, C) = \varphi - \theta + 2\pi\mathbb{Z}$이다. $O$, $B$, $C$가 한 직선 위에 있으면 $C$는 직선 $OB$ 위에 있고 $O$와 다르므로, $c = tb$인 $0$이 아닌 실수 $t$가 있다. $t > 0$이면 $0$이, $t < 0$이면 $\pi$가 $\operatorname{dang}_O(B, C)$에 속한다((5)와 선분 (4), (7)). 어느 쪽이든 $\varphi - \theta \in \pi\mathbb{Z}$이다. 거꾸로 $\varphi - \theta = \pi k$이고 $k$가 정수이면, $k$가 짝수일 때 $0$이, 홀수일 때 $\pi$가 $\operatorname{dang}_O(B, C)$에 속하고, (5)에 의해 두 경우 모두 세 점은 한 직선 위에 있다. 끝으로 $\exp(2i\varphi) = \exp(2i\theta)$인 것은 정확히 $2\varphi - 2\theta \in 2\pi\mathbb{Z}$일 때이고([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3′)), 이것은 $\varphi - \theta \in \pi\mathbb{Z}$와 같다.
:::

## 예시와 반례

:::example[점 0 에서 14 와 5 + 12i 를 볼 때]
$O = 0$, $A = 14$, $B = 5 + 12i$이면 $|A| = 14$, $|B| = 13$이고 $\operatorname{dot}(A, B) = 70$, $\operatorname{crs}(A, B) = 168$입니다. (1)의 (ii)에 의해 $\operatorname{dang}_O(A, B)$는 $\cos\theta = 70/182 = 5/13$이고 $\sin\theta = 168/182 = 12/13$인 실수 $\theta$ 전체입니다. $B$에서 $A$로 재면 코사인은 그대로 $5/13$이고 사인은 $-12/13$입니다. (3)대로 부호가 바뀐 각입니다.
:::

:::example[90도씩 세 번 돌기]
$O = 0$에서 $A = 1$, $B = 2i$, $C = -3$, $D = -i$를 봅니다. $B/A = 2i$, $C/B = \tfrac{3}{2}i$, $D/C = \tfrac{1}{3}i$이므로 이웃한 두 점 사이의 방향각에는 모두 $\pi/2$가 들어 있습니다. (2)를 두 번 쓰면 $\tfrac{3\pi}{2} \in \operatorname{dang}_O(A, D)$입니다. $D/A = -i$이므로 $-\tfrac{\pi}{2}$도 같은 집합에 들어 있고, 두 수의 차는 $2\pi$입니다. 왼쪽으로 270도 도는 것과 오른쪽으로 90도 도는 것이 같은 곳에서 끝난다는 말입니다.
:::

:::counterexample[방향각은 순서를 바꾸면 같지 않다]
$O = 0$, $A = 1$, $B = i$이면 $\operatorname{dang}_O(A, B) = \tfrac{\pi}{2} + 2\pi\mathbb{Z}$이고 $\operatorname{dang}_O(B, A) = -\tfrac{\pi}{2} + 2\pi\mathbb{Z}$입니다. 두 집합은 공통 원소가 없습니다. 학교에서 재는 각은 두 반직선의 순서를 따지지 않지만 방향각은 따집니다.
:::

:::counterexample[맞은편 점으로 바꾼 (4)]
$O = 0$, $A = 1$, $B = i$에서 $B$를 직선 $OB$ 위의 다른 점 $B' = -i$로 바꾸면 방향각은 $\tfrac{\pi}{2} + 2\pi\mathbb{Z}$에서 $-\tfrac{\pi}{2} + 2\pi\mathbb{Z}$로 바뀝니다. $B'$이 반직선 $OB$ 위에 있지 않기 때문입니다. 두 배 한 각은 $\exp(2i \cdot \tfrac{\pi}{2}) = \exp(2i \cdot (-\tfrac{\pi}{2})) = -1$로 같고, 이것이 (8)의 (ii)입니다.
:::

## 확인 질문

:::check[$O$에서 볼 때 $\frac{2\pi}{3} \in \operatorname{dang}_O(A, B)$이고 $\frac{2\pi}{3} \in \operatorname{dang}_O(B, C)$이면 $\operatorname{dang}_O(C, A)$는 어떤 집합인가?]
(2)에 의해 $\tfrac{4\pi}{3} \in \operatorname{dang}_O(A, C)$이고 (3)에 의해 $-\tfrac{4\pi}{3} \in \operatorname{dang}_O(C, A)$입니다. $2\pi$를 더하면 $\tfrac{2\pi}{3}$이므로 $\operatorname{dang}_O(C, A) = \tfrac{2\pi}{3} + 2\pi\mathbb{Z}$입니다. 세 번 돌아 제자리로 온 것입니다.
:::

:::check[$\operatorname{dang}_O(A, B) = \operatorname{dang}_O(B, A)$가 되는 것은 언제인가?]
$\theta \in \operatorname{dang}_O(A, B)$라 하면 (3)과 (1)에 의해 두 집합이 같은 것은 $\theta$와 $-\theta$의 차 $2\theta$가 $2\pi\mathbb{Z}$에 속할 때, 곧 $\theta \in \pi\mathbb{Z}$일 때입니다. (5)에 의해 두 반직선이 같거나 $O$가 $A$와 $B$ 사이에 있을 때이고, 세 점이 한 직선 위에 있다는 말과 같습니다.
:::
