---
title: 쌍곡 코사인 법칙
title_en: Hyperbolic Law of Cosines
aliases: [쌍곡 삼각형, 쌍곡 삼각형의 코사인 법칙, 변의 코사인 법칙, hyperbolic triangle, hyperbolic law of cosines, first hyperbolic law of cosines]
kind: theorem
field: geometry
msc: ["51M10", "51M09"]
level: undergrad
summary: "세 점 사이의 세 쌍곡 거리와 한 꼭짓점의 각을 잇는 등식을 증명하고 쌍곡 삼각형을 정의한다. 각이 세 거리만으로 정해지므로 쌍곡 등거리사상은 모두 각을 보존한다. 두 변을 정하고 끼인 각을 벌리면 마주 보는 변이 길어지고, 한 삼각형에서 긴 변의 맞은편 각이 크다."
requires: [real-number-arithmetic, order-properties-of-reals, interval, complex-number, complex-conjugate, modulus-of-complex-number, cosine-and-sine, definition-of-pi, inverse-cosine, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, cayley-transform, hyperbolic-distance, hyperbolic-isometry, hyperbolic-line, hyperbolic-segments-and-rays, disc-model-of-hyperbolic-distance, hyperbolic-angle]
proof: full
sources:
  - ref: papadopoulos-lobachevsky-trigonometry
    loc: "4. The hyperbolic trigonometric formulae, 식 (3)의 둘째 식, p.11–12"
    checked: original
    note: "출처는 로바쳅스키의 식을 평행각의 함수 Π 로 적는다. 출처의 둘째 식은 1 − cos Π(b) cos Π(c) cos A = sin Π(b) sin Π(c)/sin Π(a) 이다. 출처가 적는 sin Π(p) = 1/cosh p 와 거기서 나오는 cos Π(p) = tanh p 를 넣고 cosh b cosh c 를 곱하면 (1)의 식이 된다. 출처는 증명의 개요를 3차원 쌍곡공간과 호로구면으로 설명하고, 이 항목은 원판에서 계산한다."
  - ref: petrunin-euclidean-plane
    loc: "11 Neutral plane, B Three angles of a triangle, 11.9 Proposition, p.85–86; 12 Hyperbolic plane, A The conformal disc model, p.92; D Axioms, 12.19 Claim, p.100–101"
    checked: original
    note: "출처의 h-triangle 은 h-point 셋의 순서 있는 묶음이고 한 h-line 위의 세 점도 허락한다. 이 항목의 쌍곡 삼각형은 한 쌍곡 직선 위에 있지 않은 세 점이다. 11.9 는 두 변이 같은 두 삼각형에서 끼인 각이 작은 쪽의 마주 보는 변이 짧다는 것으로 (3)과 같은 내용이고, 출처는 두 삼각형의 두 변을 겹쳐 놓고, 나머지 두 꼭짓점의 수직이등분선의 어느 쪽에 점이 있는지로 거리를 견주어 증명한다. 12.19 는 두 변과 끼인 각이 합동을 정한다는 것이며, 출처도 꼭짓점을 원판의 중심으로 옮겨 증명한다."
  - ref: petrunin-euclidean-plane
    loc: "4 Congruent triangles, C Isosceles triangles, 4.2 Theorem, 4.3 Exercise, p.32; 5 Perpendicular lines, B Perpendicular bisector, 5.4 Exercise, p.38"
    checked: original
    note: "유클리드 평면과 쌍곡평면에 함께 통하는 공리로 다룬다. 4.2 는 두 변이 같은 것과 두 각이 같은 것이 서로 같다는 정리이고, 5.4 는 큰 변의 맞은편 각이 크다는 연습문제이다. 둘이 (5)의 내용이다. 4.3 은 세 변이 같은 삼각형의 세 각이 같다는 연습문제로 마지막 확인 질문과 같다."
  - ref: girondo-munoz-triangle-groups
    loc: "5. The vertex criterion, 식 (6)의 둘째 식, p.10"
    checked: original
    note: "출처는 쌍곡 삼각법의 잘 알려진 식으로 (1)의 식을 증명 없이 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$ 위의 쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], 쌍곡 등거리사상은 [[hyperbolic-isometry|쌍곡 등거리사상]], 쌍곡 직선은 [[hyperbolic-line|쌍곡 직선]], 쌍곡 선분과 쌍곡 반직선은 [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]], 쌍곡 각 $\angle_P(Q, R)$는 [[hyperbolic-angle|쌍곡 각]]의 것이다. $\cosh$와 $\sinh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]], $\operatorname{arcosh}$는 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]], $\arccos$는 [[inverse-cosine|아크코사인]]의 것이다.

**쌍곡 삼각형.** $\mathfrak{H}$의 세 점 $P$, $Q$, $R$를 모두 원소로 갖는 쌍곡 직선이 없을 때, 순서 있는 세 점 $(P, Q, R)$를 **쌍곡 삼각형**(hyperbolic triangle) $PQR$라 한다. $P$, $Q$, $R$를 그 **꼭짓점**, 쌍곡 선분 $[Q, R]_{\mathfrak{H}}$, $[R, P]_{\mathfrak{H}}$, $[P, Q]_{\mathfrak{H}}$를 그 **변**이라 한다. 변의 길이와 각을
$$
\begin{aligned}
a &= d_{\mathfrak{H}}(Q, R), &\alpha &= \angle_P(Q, R), \\
b &= d_{\mathfrak{H}}(R, P), &\beta &= \angle_Q(R, P), \\
c &= d_{\mathfrak{H}}(P, Q), &\gamma &= \angle_R(P, Q)
\end{aligned}
$$
로 쓴다. 곧 $a$, $b$, $c$는 차례로 각 $\alpha$, $\beta$, $\gamma$의 맞은편 변의 길이이다. 쌍곡 삼각형은 세 점이지 변으로 둘러싸인 영역이 아니다.

다음이 성립한다.

1. (**코사인 법칙**) $P$, $Q$, $R \in \mathfrak{H}$이고 $Q \ne P$, $R \ne P$라 하자. $a$, $b$, $c$, $\alpha$를 위와 같이 정하면, 세 점이 한 쌍곡 직선 위에 있든 아니든
   $$
   \begin{aligned}
   \cosh a &= \cosh b\cosh c \\
   &\quad - \sinh b\sinh c\cos\alpha
   \end{aligned}
   $$
   이다.
2. (**세 거리가 각을 정한다**) (1)의 가정에서
   $$
   \begin{aligned}
   &\alpha = \\
   &\ \ \arccos\frac{\cosh b\cosh c - \cosh a}{\sinh b\sinh c}
   \end{aligned}
   $$
   이다. 따라서 $f : \mathfrak{H} \to \mathfrak{H}$가 쌍곡 등거리사상이면 $\angle_{f(P)}(f(Q), f(R)) = \angle_P(Q, R)$이다. $R_1$, $R_2$가 $P$에서 시작하는 두 쌍곡 반직선이면 $f(R_1)$과 $f(R_2)$ 사이의 각은 $R_1$과 $R_2$ 사이의 각과 같다.
3. (**끼인 각과 마주 보는 변**) $b$, $c$가 양의 실수일 때, $\theta \in [0, \pi]$에서의 값이
   $$
   \begin{aligned}
   &\operatorname{arcosh}(\cosh b\cosh c \\
   &\qquad - \sinh b\sinh c\cos\theta)
   \end{aligned}
   $$
   인 함수는 정의되고 순증가이며, $0$에서의 값은 $|b - c|$이고 $\pi$에서의 값은 $b + c$이다. 따라서 $P$, $Q$, $R$와 $P'$, $Q'$, $R'$이 $\mathfrak{H}$의 점이고 $d_{\mathfrak{H}}(P, Q) = d_{\mathfrak{H}}(P', Q') > 0$, $d_{\mathfrak{H}}(P, R) = d_{\mathfrak{H}}(P', R') > 0$이면, $d_{\mathfrak{H}}(Q, R) < d_{\mathfrak{H}}(Q', R')$인 것은 정확히 $\angle_P(Q, R) < \angle_{P'}(Q', R')$일 때이다.
4. (삼각형의 변과 각) $PQR$가 쌍곡 삼각형이면 $Q$, $R$, $P$의 순서를 어떻게 바꾸어도 쌍곡 삼각형이고, $a$, $b$, $c$는 양수이며 $\alpha$, $\beta$, $\gamma$는 $0$보다 크고 $\pi$보다 작다. 또 $a < b + c$, $b < c + a$, $c < a + b$이다.
5. (**큰 변의 맞은편 각이 크다**) $PQR$가 쌍곡 삼각형이면, $a < b$인 것은 정확히 $\alpha < \beta$일 때이고 $a = b$인 것은 정확히 $\alpha = \beta$일 때이다.
:::

:::english
The hyperbolic distance $d_{\mathfrak{H}}$ on the upper half-plane $\mathfrak{H}$, hyperbolic isometries, hyperbolic lines, segments and rays, the hyperbolic angle $\angle_P(Q, R)$, $\cosh$, $\sinh$, $\operatorname{arcosh}$ and $\arccos$ are those of their entries.

**Hyperbolic triangles.** When no hyperbolic line contains all of three points $P$, $Q$, $R$ of $\mathfrak{H}$, the ordered triple $(P, Q, R)$ is called the **hyperbolic triangle** $PQR$. The points $P$, $Q$, $R$ are its **vertices**, and the hyperbolic segments $[Q, R]_{\mathfrak{H}}$, $[R, P]_{\mathfrak{H}}$, $[P, Q]_{\mathfrak{H}}$ are its **sides**. We write the side lengths and angles as
$$
\begin{aligned}
a &= d_{\mathfrak{H}}(Q, R), &\alpha &= \angle_P(Q, R), \\
b &= d_{\mathfrak{H}}(R, P), &\beta &= \angle_Q(R, P), \\
c &= d_{\mathfrak{H}}(P, Q), &\gamma &= \angle_R(P, Q).
\end{aligned}
$$
Thus $a$, $b$, $c$ are the lengths of the sides opposite the angles $\alpha$, $\beta$, $\gamma$ in turn. A hyperbolic triangle is three points, not the region enclosed by its sides.

The following hold.

1. (**Law of cosines**) Let $P$, $Q$, $R \in \mathfrak{H}$ with $Q \ne P$ and $R \ne P$. With $a$, $b$, $c$, $\alpha$ defined as above, whether or not the three points lie on one hyperbolic line,
   $$
   \begin{aligned}
   \cosh a &= \cosh b\cosh c \\
   &\quad - \sinh b\sinh c\cos\alpha.
   \end{aligned}
   $$
2. (**The three distances determine the angle**) Under the assumptions of (1),
   $$
   \begin{aligned}
   &\alpha = \\
   &\ \ \arccos\frac{\cosh b\cosh c - \cosh a}{\sinh b\sinh c}.
   \end{aligned}
   $$
   Hence if $f : \mathfrak{H} \to \mathfrak{H}$ is a hyperbolic isometry, then $\angle_{f(P)}(f(Q), f(R)) = \angle_P(Q, R)$. If $R_1$, $R_2$ are two hyperbolic rays starting at $P$, the angle between $f(R_1)$ and $f(R_2)$ equals the angle between $R_1$ and $R_2$.
3. (**The included angle and the opposite side**) If $b$, $c$ are positive real numbers, the function whose value at $\theta \in [0, \pi]$ is
   $$
   \begin{aligned}
   &\operatorname{arcosh}(\cosh b\cosh c \\
   &\qquad - \sinh b\sinh c\cos\theta)
   \end{aligned}
   $$
   is defined and strictly increasing, with value $|b - c|$ at $0$ and $b + c$ at $\pi$. Hence if $P$, $Q$, $R$ and $P'$, $Q'$, $R'$ are points of $\mathfrak{H}$ with $d_{\mathfrak{H}}(P, Q) = d_{\mathfrak{H}}(P', Q') > 0$ and $d_{\mathfrak{H}}(P, R) = d_{\mathfrak{H}}(P', R') > 0$, then $d_{\mathfrak{H}}(Q, R) < d_{\mathfrak{H}}(Q', R')$ if and only if $\angle_P(Q, R) < \angle_{P'}(Q', R')$.
4. (Sides and angles of a triangle) If $PQR$ is a hyperbolic triangle, then so is every reordering of $P$, $Q$, $R$; the lengths $a$, $b$, $c$ are positive, and $\alpha$, $\beta$, $\gamma$ are greater than $0$ and less than $\pi$. Moreover $a < b + c$, $b < c + a$, $c < a + b$.
5. (**The larger side is opposite the larger angle**) If $PQR$ is a hyperbolic triangle, then $a < b$ if and only if $\alpha < \beta$, and $a = b$ if and only if $\alpha = \beta$.
:::

## 직관

한 점 $P$에서 두 방향으로 길이 $b$, $c$만큼 갔을 때 두 끝이 얼마나 떨어지는지를 알려 주는 식입니다. 방향이 같으면 $\cos\alpha = 1$이고 식은 $\cosh a = \cosh(b - c)$가 됩니다. 방향이 반대이면 $\cosh a = \cosh(b + c)$입니다. 그 사이의 각에서는 두 값 사이를 차례로 지나갑니다.

길이가 아주 작을 때 $\cosh x$를 $1 + \tfrac{1}{2}x^2$으로, $\sinh x$를 $x$로 바꾸어 읽으면 $a^2 = b^2 + c^2 - 2bc\cos\alpha$에 가까운 식이 됩니다. 작은 삼각형은 유클리드 삼각형과 구별하기 어렵습니다. 길이가 커지면 사정이 달라집니다. 각이 $0$이 아니면 두 길이가 함께 커질 때 $a$는 $b + c$에서 일정한 만큼만 모자란 값에 다가갑니다. 멀리 있는 두 점 사이를 가는 가장 짧은 길이 $P$ 가까이를 지나게 된다고 생각하면 됩니다.

각이 거리만으로 적힌다는 것이 (2)입니다. 그래서 거리를 보존하는 사상이 어떤 식으로 주어졌는지 몰라도 각을 보존한다는 것을 알 수 있습니다.

## 증명

:::idea
꼭짓점 $P$를 원판의 중심으로 옮기면 $b$와 $c$는 두 점의 절댓값으로, $\alpha$는 두 반지름 사이의 각으로 나타난다. 원판에서 두 점의 거리를 주는 식에 넣으면 끝난다. 나머지는 이 식을 $\cos\alpha$에 관해 풀거나 단조성을 읽은 것이다.
:::

:::hint
$t = \tanh\dfrac{b}{2}$이면 $\dfrac{1 + t^2}{1 - t^2}$과 $\dfrac{2t}{1 - t^2}$은 무엇인가?
:::

:::hint
(5)에서는 $\cos\alpha$와 $\cos\beta$를 (1)로 쓰고 공통분모로 뺀 뒤, 분자를 쌍곡코사인과 쌍곡사인의 덧셈 공식으로 정리한다.
:::

:::proof
"원판 (2)"는 [[disc-model-of-hyperbolic-distance|원판 모형]], "각 (1)"은 [[hyperbolic-angle|쌍곡 각]], "역쌍곡 (6)"은 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]], "쌍곡 (5)"는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]], "아크 (1)"은 [[inverse-cosine|아크코사인]]의 번호이다.

**1의 증명.** $u = \operatorname{Cay}_P(Q)$, $v = \operatorname{Cay}_P(R)$로 두자. 원판 (1), (3)에 의해 $|u| = \tanh\dfrac{c}{2}$, $|v| = \tanh\dfrac{b}{2}$이고 $d_{\mathbb{D}}(u, v) = a$이다. 각 (1)에 의해 $\operatorname{Re}(\overline{u}v) = |u|\,|v|\cos\alpha$이므로
$$
|u - v|^2 = |u|^2 + |v|^2 - 2|u|\,|v|\cos\alpha
$$
이다. 원판 (2)에 의해
$$
\cosh a = \frac{N}{(1 - |u|^2)(1 - |v|^2)}
$$
이고, 여기서
$$
\begin{aligned}
N &= (1 - |u|^2)(1 - |v|^2) + 2|u - v|^2 \\
&= (1 + |u|^2)(1 + |v|^2) \\
&\quad - 4|u|\,|v|\cos\alpha
\end{aligned}
$$
이다. 역쌍곡 (6)에 의해 $\dfrac{1 + |u|^2}{1 - |u|^2} = \cosh c$, $\dfrac{2|u|}{1 - |u|^2} = \sinh c$이고 $v$에 대해서는 $\cosh b$, $\sinh b$이므로 식이 나온다.

**2의 증명.** $b > 0$, $c > 0$이므로 쌍곡 (3)에 의해 $\sinh b\sinh c > 0$이다. (1)을 $\cos\alpha$에 관해 풀고 $0 \le \alpha \le \pi$에서 $\arccos(\cos\alpha) = \alpha$임을 쓴다(아크 (2)). $f$가 쌍곡 등거리사상이면 $f$는 단사이므로([[hyperbolic-isometry|쌍곡 등거리사상]]의 (6)) $f(Q)$, $f(R)$는 $f(P)$와 다르고 세 거리가 그대로이므로 각도 같다. 반직선에 대해서는 $R_1$, $R_2$에서 $P$가 아닌 점 $Q$, $R$를 하나씩 잡으면, $f(R_1)$은 $f(P)$에서 시작하고 $f(Q)$를 지나는 쌍곡 반직선이고([[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]]의 (6)) $f(R_2)$도 그러므로 앞의 경우이다.

**3의 증명.** 쌍곡 (5)와 (1)에 의해 $\cosh(b \pm c) = \cosh b\cosh c \pm \sinh b\sinh c$이다. $-1 \le \cos\theta \le 1$이므로 $\operatorname{arcosh}$의 인수는 $\cosh(b - c)$ 이상 $\cosh(b + c)$ 이하이고, 특히 $1$ 이상이다. $\cos$는 $[0, \pi]$에서 순감소이고(아크 (1)) $\sinh b\sinh c > 0$이므로 인수는 $\theta$에 관해 순증가이고, $\operatorname{arcosh}$도 순증가이다(역쌍곡 (2)). $\cosh(b - c) = \cosh|b - c|$이므로 양 끝의 값도 나온다. 뒤 문장은, (1)에 의해 두 거리 $d_{\mathfrak{H}}(Q, R)$와 $d_{\mathfrak{H}}(Q', R')$이 같은 $b$, $c$에 대한 이 함수의 두 각에서의 값이라는 것에서 나온다.

**4의 증명.** 세 점을 모두 원소로 갖는 쌍곡 직선이 없다는 조건은 순서와 무관하다. 셋 가운데 둘이 같으면 서로 다른 점은 많아야 둘이고, 점 하나나 서로 다른 두 점을 지나는 쌍곡 직선은 언제나 있으므로([[hyperbolic-line|쌍곡 직선]]의 (5)의 (iii)과 (3)) 세 점은 서로 다르고 $a$, $b$, $c > 0$이다. 각의 범위는 각 (2)의 (iii)이고, 순부등식은 쌍곡 선분과 반직선의 (2)의 (iv)이다.

**5의 증명.** $A = \cosh a$, $B = \cosh b$, $C = \cosh c$로 쓰자. (1)을 두 꼭짓점 $P$, $Q$에 쓰면
$$
\begin{aligned}
&\cos\alpha - \cos\beta \\
&\quad = \frac{BC - A}{\sinh b\sinh c} - \frac{AC - B}{\sinh a\sinh c} \\
&\quad = \frac{M}{\sinh a\sinh b\sinh c}
\end{aligned}
$$
이고
$$
\begin{aligned}
M &= (BC - A)\sinh a \\
&\quad - (AC - B)\sinh b \\
&= C(B\sinh a - A\sinh b) \\
&\quad - (A\sinh a - B\sinh b)
\end{aligned}
$$
이다. 쌍곡 (5)에 의해 $B\sinh a - A\sinh b = \sinh(a - b)$이다. 또 $2A\sinh a = \sinh(2a)$, $2B\sinh b = \sinh(2b)$이고, $2a = (a + b) + (a - b)$, $2b = (a + b) - (a - b)$로 놓고 덧셈 공식을 쓰면 $\sinh(2a) - \sinh(2b) = 2\cosh(a + b)\sinh(a - b)$이다. 따라서
$$
\begin{aligned}
M = {}&-\sinh(a - b) \\
&\cdot \bigl(\cosh(a + b) - \cosh c\bigr)
\end{aligned}
$$
이다. (4)에 의해 $0 < c < a + b$이므로 괄호 안은 양수이다. 그러므로 $\cos\alpha - \cos\beta$의 부호는 $b - a$의 부호와 같다. $\cos$가 $[0, \pi]$에서 순감소이므로 $\alpha < \beta$인 것은 $\cos\alpha > \cos\beta$인 것, 곧 $a < b$인 것과 같고, 등호의 경우도 같다.
:::

## 예시와 반례

:::example[$i$, $2i$, $1 + i$를 꼭짓점으로 하는 쌍곡 삼각형]
$P = i$, $Q = 2i$, $R = 1 + i$라 합시다. $\cosh a = 1 + \dfrac{2}{4} = \tfrac{3}{2}$, $\cosh b = 1 + \tfrac{1}{2} = \tfrac{3}{2}$, $\cosh c = 1 + \tfrac{1}{4} = \tfrac{5}{4}$이고 $\sinh a = \sinh b = \tfrac{\sqrt{5}}{2}$, $\sinh c = \tfrac{3}{4}$입니다. (2)에 의해
$$
\begin{aligned}
\cos\alpha = \cos\beta &= \frac{\frac{15}{8} - \frac{3}{2}}{\frac{\sqrt{5}}{2} \cdot \frac{3}{4}} = \frac{1}{\sqrt{5}}, \\
\cos\gamma &= \frac{\frac{9}{4} - \frac{5}{4}}{\frac{5}{4}} = \frac{4}{5}
\end{aligned}
$$
이고 각은 약 $1.1071$, $1.1071$, $0.6435$입니다. 두 변 $a$, $b$의 길이가 같고 그 맞은편 각도 같습니다. 그림에서 $P$, $Q$, $R$를 유클리드 선분으로 이으면 직각이등변삼각형이지만, 쌍곡 삼각형으로는 길이가 같은 두 변이 다른 쌍입니다.
:::

:::example[두 변의 길이가 $1$일 때 마주 보는 변]
$b = c = 1$이고 $\alpha$가 $\tfrac{\pi}{3}$, $\tfrac{\pi}{2}$, $\tfrac{2\pi}{3}$이면 $a$는 차례로 약 $1.1163$, $1.5134$, $1.7877$입니다. 유클리드 평면에서는 $1$, $1.4142$, $1.7321$입니다. $b = c = 0.1$이면 $\alpha = \tfrac{\pi}{2}$일 때 $a \approx 0.14154$이고 유클리드의 값은 $0.14142$입니다. $b = c = 5$이면 같은 각에서 $a \approx 9.3069$로 $b + c = 10$에 가깝습니다.
:::

:::counterexample[코사인 법칙의 부호를 유클리드 식처럼 읽은 경우]
$\cosh a = \cosh b\cosh c + \sinh b\sinh c\cos\alpha$로 쓰면 틀립니다. $\alpha = 0$이고 $b = c = 1$이면 $Q$와 $R$는 같은 점이므로 $a = 0$이어야 하는데, 이 식은 $\cosh a = \cosh 2$를 줍니다.
:::

## 확인 질문

:::check[세 점이 한 쌍곡 직선 위에 있고 $\alpha = \pi$이면 코사인 법칙은 무엇을 말하는가?]
$\cos\alpha = -1$이므로 $\cosh a = \cosh b\cosh c + \sinh b\sinh c = \cosh(b + c)$이고, $a = b + c$입니다. $P$가 $[Q, R]_{\mathfrak{H}}$에 든다는 것과 맞습니다.
:::

:::check[세 변의 길이가 모두 같은 쌍곡 삼각형의 세 각은 같은가?]
같습니다. (5)에 의해 $a = b$이면 $\alpha = \beta$이고, 꼭짓점의 순서를 바꾸어 쓰면 나머지 각도 같습니다. 한 변의 길이가 $1$이면 세 각은 약 $0.9188$로, $\tfrac{\pi}{3} \approx 1.0472$보다 작습니다.
:::
