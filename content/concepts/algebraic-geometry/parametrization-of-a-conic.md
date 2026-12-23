---
title: 기약 이차곡선의 매개화
title_en: Parametrization of an Irreducible Conic
aliases: [이차곡선, 이차곡선의 매개화, 이차곡선을 매개화하는 행렬, conic, plane conic, parametrization of a conic, rational parametrization of a conic]
kind: theorem
field: algebraic-geometry
msc: ["14H50", "14N05"]
level: undergrad
summary: 기약 이차곡선에 단순점이 하나라도 있으면 사영변환으로 XZ − Y² 의 상수배로 옮길 수 있고, 그 점은 사영직선의 점과 하나씩 짝지어진다. 이 매개식을 d차 곡선의 식에 넣으면 2d차 동차다항식이 되어, 이차곡선을 인수로 갖지 않는 d차 곡선은 이차곡선과 많아야 2d 개의 점에서 만난다. 표수가 2 인 체에서도 된다.
requires: [field, ring-homomorphism, characteristic-of-a-ring, polynomial-ring-in-several-variables, substitution-in-several-variables, total-degree-and-homogeneous-polynomials, divisibility-in-integral-domains, invertible-matrix-over-a-field, mathematical-induction, projective-plane-over-a-field, lines-in-the-projective-plane, projective-transformation, homogenization, binary-forms, plane-algebraic-curve, line-and-plane-curve, points-of-a-plane-curve, formal-partial-derivatives, multiplicity-of-a-point-on-a-curve]
proof: full
sources:
  - ref: borisov-adventures-algebraic-geometry
    loc: "7절 Line bundle O(1) on CPⁿ. Maps to projective spaces., 식 (7.2)와 그 뒤의 문단, 각주 7.2, p.28; 10절 Cubic curves in CP². Group law., 첫 문단, p.40"
    checked: original
    note: "출처는 복소수 위에서 (y₀ : y₁) 을 (y₀² : y₀y₁ : y₁²) 으로 보내는 사상의 상이 x₀x₂ − x₁² = 0 이고, CP² 의 다른 'smooth conic' 도 이 곡선과 동형이라고 적으며, 까닭으로 세 복소 변수의 이차형식이 계수(rank)로 정해진다는 것을 든다. 진술 (1)의 전단사와 (2)가 이것에 해당한다. 이 항목은 바탕을 아무 체로 하고, 이차형식의 분류 대신 단순점과 접선을 정해진 자리로 옮겨 증명한다. 출처는 같은 문단에서 원 x² + y² = 1 의 매개식 x = 2t/(t² + 1), y = (t² − 1)/(t² + 1) 을 예로 들고 피타고라스 세 수의 분류에 쓰인다고 적는다. 예시 'x² + xy + y² = z² 의 정수해 만들기'는 같은 생각을 다른 이차곡선에 쓴 것이다. p.40 은 계수가 3 인 이차곡선이 기저를 바꾸면 x₀x₂ − x₁² = 0 이 되어 CP¹ 과 동형이라고 다시 적는다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "7절의 Exercise 3, p.30"
    checked: original
    note: "출처는 식 (7.2)의 사상이 매장(embedding)이라는 것을 연습문제로 둔다. 진술 (1)의 단사가 그 일부이다."
  - ref: dalawat-congruent-numbers
    loc: "1절, 식 (1)의 증명 다음의 문단, p.3"
    checked: original
    note: "출처는 유리수점 O 를 갖는 사영 이차곡선 C 에 대하여, 점 P 를 직선 OP 로, O 는 O 에서의 접선으로 보내는 함수가 C 에서 O 를 지나는 직선 전체가 이루는 사영직선으로의 동형이라고 증명 없이 적고, a² + b² = c² 과 (1 : 0 : 1) 을 예로 든다. 진술 (2)와 (3)의 (i), (iii)이 이것에 해당한다. 이 항목은 바탕을 아무 체로 하고, 단순점을 [0 : 1] 의 자리에 놓는 매개식으로 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]이고 $S = k[X, Y, Z]$와 $k[U, V]$가 부정원이 셋, 둘인 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 동차다항식은 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]], $\mathbb{P}^1(k)$와 $\mathbb{P}^2(k)$는 [[projective-plane-over-a-field|체 위의 사영평면]], $MP$와 $M\ell$은 [[projective-transformation|사영변환]], $F \circ M$은 [[homogenization|동차화]]의 것이다. 곡선, $\mathbf{Z}_{\mathbb{P}}(F)$, 기약, 직선의 식은 [[plane-algebraic-curve|사영평면의 대수곡선]], 단순점, 특이점, 접선은 [[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도, 특이점과 접선]], 영점과 $\lambda_p$는 [[binary-forms|부정원이 둘인 동차다항식의 영점]]의 것이다.

**이차곡선.** $2$차 곡선, 곧 $S$의 $0$이 아닌 $2$차 동차다항식을 **이차곡선**(conic)이라 한다. 기약이라고 가정하지 않는다. $C_0 = XZ - Y^2$이라 하자.

**매개화.** $M \in GL_3(k)$라 하자. $[s : t] \in \mathbb{P}^1(k)$에 대하여
$$
\varphi_M([s : t]) = M[s^2 : st : t^2]
$$
로 정한다. $s$와 $t$가 모두 $0$은 아니므로 $s^2$과 $t^2$도 모두 $0$은 아니고, $(s, t)$를 $c$배 하면 $(s^2, st, t^2)$은 $c^2$배가 되므로, $\varphi_M$은 함수 $\mathbb{P}^1(k) \to \mathbb{P}^2(k)$이다. $G \in S$에 대하여 $G \circ M$의 $X, Y, Z$에 $U^2, UV, V^2$을 대입한 다항식을 $\theta_M(G) \in k[U, V]$로 쓴다. 이차곡선 $C$에 대하여 $C \circ M = cC_0$이고 $c \ne 0$인 $c \in k$가 있을 때 **$M$이 $C$를 매개화한다**고 한다.

다음이 성립한다.

1. (곡선 $XZ - Y^2$) $C_0$은 기약이고, $\varphi_{I_3}$은 $\mathbb{P}^1(k)$에서 $\mathbf{Z}_{\mathbb{P}}(C_0)$으로의 전단사이다. $C_0$ 위의 점은 모두 단순점이고, $[s^2 : st : t^2]$에서 $C_0$의 접선의 식은 $t^2X - 2stY + s^2Z$이다.
2. (매개화할 수 있는 조건) $C$가 이차곡선이라 하자. $C$를 매개화하는 $M \in GL_3(k)$가 있는 것은 정확히 $C$가 기약이고 단순점을 가질 때이다. 이때 $C$의 단순점 $P$마다, $C$를 매개화하고 $\varphi_M([0 : 1]) = P$인 $M$이 있다.

(3)과 (5)에서 $C$는 이차곡선이고 $M$은 $C$를 매개화한다.

3. (점과 직선)
   - (i) $\varphi_M$은 $\mathbb{P}^1(k)$에서 $\mathbf{Z}_{\mathbb{P}}(C)$로의 전단사이다. 따라서 $k$가 유한집합이면 $C$ 위의 점은 $|k| + 1$개이고, $k$가 유한집합이 아니면 $\mathbf{Z}_{\mathbb{P}}(C)$도 유한집합이 아니다. 어느 체에서나 $C$ 위에는 점이 셋 이상 있다.
   - (ii) $C$ 위의 점은 모두 단순점이고, 직선 위에 있는 $C$의 점은 많아야 둘이다. 곧 $C$ 위의 서로 다른 세 점은 한 직선 위에 있지 않다.
   - (iii) $P$가 $C$ 위의 점이고 $\ell$이 $P$를 지나는 직선이라 하자. $\ell$이 $P$에서 $C$의 접선이면 $\ell$ 위에 있는 $C$의 점은 $P$뿐이고, 접선이 아니면 정확히 둘이다. 따라서 $C$ 위의 서로 다른 두 점에서의 접선은 서로 다르다.
4. (기약 이차곡선의 점) 기약 이차곡선 $C$는 다음 셋 가운데 정확히 하나이다.
   - (ㄱ) $C$ 위에 점이 없다.
   - (ㄴ) $C$ 위의 점은 하나뿐이고, 그 점은 특이점이다.
   - (ㄷ) $C$를 매개화하는 $M \in GL_3(k)$가 있다.

   따라서 기약 이차곡선 위에 서로 다른 점이 둘 이상 있으면 (3)과 (5)를 쓸 수 있다.
5. (매개식을 대입하기) $G \in S$가 $d$차 동차다항식이라 하자($G = 0$이어도 된다).
   - (i) $\theta_M : S \to k[U, V]$는 상수를 그대로 두는 [[ring-homomorphism|환 준동형]]이다. $\theta_M(G)$는 $2d$차 동차다항식이고, $s, t \in k$이면 $\theta_M(G)(s, t) = G(M(s^2, st, t^2))$이다. 따라서 $p \in \mathbb{P}^1(k)$에 대하여 $\varphi_M(p) \in \mathbf{Z}_{\mathbb{P}}(G)$인 것은 정확히 $\theta_M(G)$의 $p$에서의 값이 $0$일 때이다.
   - (ii) $\theta_M(G) = 0$인 것은 정확히 $C \mid G$일 때이다.
   - (iii) $C \nmid G$이면 $C$와 $G$ 위에 모두 있는 점은 많아야 $2d$개이다.
   - (iv) $p, q \in \mathbb{P}^1(k)$가 서로 다른 두 점이고 $L$이 두 점 $\varphi_M(p)$, $\varphi_M(q)$를 지나는 직선의 식이면, $\theta_M(L) = a\lambda_p\lambda_q$이고 $a \ne 0$인 $a \in k$가 있다.
:::

:::english
Let $k$ be a field, and let $S = k[X, Y, Z]$ and $k[U, V]$ be the polynomial rings in three and in two indeterminates. Homogeneous polynomials are those of the entry on total degree, $\mathbb{P}^1(k)$ and $\mathbb{P}^2(k)$ those of the entry on the projective plane over a field, $MP$ and $M\ell$ those of the entry on projective transformations, and $F \circ M$ that of the entry on homogenization. Curves, $\mathbf{Z}_{\mathbb{P}}(F)$, irreducible curves and equations of lines are those of the entry on algebraic curves in the projective plane; simple points, singular points and tangent lines are those of the entry on the multiplicity of a point on a curve; zeros and $\lambda_p$ are those of the entry on zeros of homogeneous polynomials in two indeterminates.

**Conics.** A curve of degree $2$, that is, a nonzero homogeneous polynomial of degree $2$ in $S$, is called a **conic**. It is not assumed to be irreducible. We put $C_0 = XZ - Y^2$.

**Parametrization.** Let $M \in GL_3(k)$. For $[s : t] \in \mathbb{P}^1(k)$ we put
$$
\varphi_M([s : t]) = M[s^2 : st : t^2].
$$
Since $s$ and $t$ are not both $0$, neither are $s^2$ and $t^2$, and multiplying $(s, t)$ by $c$ multiplies $(s^2, st, t^2)$ by $c^2$; hence $\varphi_M$ is a function $\mathbb{P}^1(k) \to \mathbb{P}^2(k)$. For $G \in S$ we write $\theta_M(G) \in k[U, V]$ for the polynomial obtained from $G \circ M$ by substituting $U^2, UV, V^2$ for $X, Y, Z$. For a conic $C$ we say that **$M$ parametrizes $C$** if there is $c \in k$, $c \ne 0$, with $C \circ M = cC_0$.

The following hold.

1. (The curve $XZ - Y^2$) $C_0$ is irreducible, and $\varphi_{I_3}$ is a bijection from $\mathbb{P}^1(k)$ to $\mathbf{Z}_{\mathbb{P}}(C_0)$. All points on $C_0$ are simple points, and an equation of the tangent line of $C_0$ at $[s^2 : st : t^2]$ is $t^2X - 2stY + s^2Z$.
2. (When a parametrization exists) Let $C$ be a conic. There is $M \in GL_3(k)$ that parametrizes $C$ exactly when $C$ is irreducible and has a simple point. In this case, for every simple point $P$ of $C$ there is an $M$ that parametrizes $C$ and satisfies $\varphi_M([0 : 1]) = P$.

In (3) and (5), $C$ is a conic and $M$ parametrizes $C$.

3. (Points and lines)
   - (i) $\varphi_M$ is a bijection from $\mathbb{P}^1(k)$ to $\mathbf{Z}_{\mathbb{P}}(C)$. Hence if $k$ is finite there are $|k| + 1$ points on $C$, and if $k$ is not finite, $\mathbf{Z}_{\mathbb{P}}(C)$ is not finite either. Over every field there are at least three points on $C$.
   - (ii) All points on $C$ are simple points, and at most two points of $C$ lie on a line. That is, three distinct points on $C$ do not lie on one line.
   - (iii) Let $P$ be a point on $C$ and $\ell$ a line through $P$. If $\ell$ is the tangent line of $C$ at $P$, then $P$ is the only point of $C$ on $\ell$; otherwise there are exactly two points of $C$ on $\ell$. Hence the tangent lines at two distinct points on $C$ are distinct.
4. (Points on an irreducible conic) An irreducible conic $C$ satisfies exactly one of the following.
   - (ㄱ) There is no point on $C$.
   - (ㄴ) There is exactly one point on $C$, and it is a singular point.
   - (ㄷ) There is $M \in GL_3(k)$ that parametrizes $C$.

   Hence (3) and (5) can be used whenever there are at least two distinct points on an irreducible conic.
5. (Substituting the parametrization) Let $G \in S$ be a homogeneous polynomial of degree $d$ ($G = 0$ is allowed).
   - (i) $\theta_M : S \to k[U, V]$ is a ring homomorphism that leaves constants unchanged. $\theta_M(G)$ is a homogeneous polynomial of degree $2d$, and $\theta_M(G)(s, t) = G(M(s^2, st, t^2))$ for $s, t \in k$. Hence for $p \in \mathbb{P}^1(k)$ we have $\varphi_M(p) \in \mathbf{Z}_{\mathbb{P}}(G)$ exactly when the value of $\theta_M(G)$ at $p$ is $0$.
   - (ii) $\theta_M(G) = 0$ exactly when $C \mid G$.
   - (iii) If $C \nmid G$, there are at most $2d$ points that lie on both $C$ and $G$.
   - (iv) If $p, q \in \mathbb{P}^1(k)$ are two distinct points and $L$ is an equation of the line through the two points $\varphi_M(p)$ and $\varphi_M(q)$, then there is $a \in k$, $a \ne 0$, with $\theta_M(L) = a\lambda_p\lambda_q$.
:::

## 직관

좌표평면에서 포물선 $x = y^2$ 위의 점은 $y$의 값 하나로 정해집니다. 동차좌표로 쓰면 $XZ = Y^2$이고, $y = s/t$라 두면 점은 $[s^2 : st : t^2]$입니다. $t = 0$일 때의 점 $[1 : 0 : 0]$까지 넣으면 포물선은 사영직선 하나를 구부려 놓은 것이 됩니다. 이 항목은 점이 둘 이상인 기약 이차곡선이 모두 좌표를 바꾸면 이 포물선이라고 말합니다.

증명에서 하는 일은 단순점 $P$를 $[0 : 0 : 1]$로, 접선을 직선 $x = 0$으로 옮기는 것뿐입니다. 그러면 식에서 $Z^2$과 $YZ$의 항이 없어지고 $X(\alpha Z + \beta X + \gamma Y) + \varepsilon Y^2$만 남습니다. 괄호 안을 새 좌표로 잡으면 $XZ - Y^2$의 상수배입니다. $P$가 단순점이라는 가정은 $\alpha \ne 0$, 곧 괄호 안이 정말로 새 좌표가 된다는 데에 쓰이고, 기약이라는 가정은 $\varepsilon \ne 0$이라는 데에 쓰입니다. $2$로 나누는 일이 없으므로 표수가 $2$여도 됩니다.

매개식의 쓸모는 부정원의 개수를 하나 줄이는 데에 있습니다. $d$차 곡선의 식에 $U^2, UV, V^2$을 넣으면 사영직선 위의 $2d$차 식이 되고, 그 영점이 두 곡선의 공통점입니다. 직선과 $d$차 곡선이 많아야 $d$개의 점에서 만난다는 것을 직선의 매개식으로 보인 것과 같은 방법입니다.

## 증명

:::idea
$C_0$에서는 모든 것을 직접 확인한다. 단순점과 그 접선을 정해진 자리로 옮기면 기약 이차곡선의 식이 $C_0$의 상수배가 되므로 나머지는 옮겨 온다. (5)의 (ii)는 $Y^2$을 $XZ$로 바꾸어 가며 $Y$에 관한 차수를 $1$ 이하로 줄인 뒤, 매개식을 넣었을 때 $U$의 지수가 짝수인 항과 홀수인 항이 서로 지워지지 않는다는 데에서 나온다.
:::

:::hint
$P = [0 : 0 : 1]$에서 접선이 $x = 0$인 이차곡선의 식에는 어떤 항이 없습니까?
:::

:::hint
$A$, $B$가 $X$와 $Z$만의 다항식일 때 $A + YB$에 $X = U^2$, $Y = UV$, $Z = V^2$을 넣어 보십시오. 두 부분에서 $U$의 지수의 홀짝은 어떻습니까?
:::

:::proof
$S$와 $k[U, V]$의 가역원은 $0$이 아닌 상수이다. $C$가 기약 이차곡선이고 $L$이 직선의 식이면 $L \nmid C$이다. $L \mid C$이면 $C = LL_1$이고 $L$과 $L_1$은 $1$차 동차다항식이어서 어느 것도 가역원이 아니기 때문이다.

**(1)의 증명.** $(s, t) \ne (0, 0)$이면 $s^2t^2 - (st)^2 = 0$이므로 $[s^2 : st : t^2] \in \mathbf{Z}_{\mathbb{P}}(C_0)$이다. 거꾸로 $xz = y^2$이고 $(x, y, z) \ne 0$이라 하자. $x \ne 0$이면 $(x^2, xy, y^2) = (x^2, xy, xz) = x(x, y, z)$이므로 $[x : y : z] = \varphi_{I_3}([x : y])$이다. $x = 0$이면 $y^2 = 0$이므로 $y = 0$이고 $[x : y : z] = [0 : 0 : 1] = \varphi_{I_3}([0 : 1])$이다. 따라서 $\varphi_{I_3}$의 상은 $\mathbf{Z}_{\mathbb{P}}(C_0)$이다. $[s^2 : st : t^2]$의 첫째 좌표가 $0$이 아니면 $s \ne 0$이고 앞의 두 좌표의 비가 $[s^2 : st] = [s : t]$를 정한다. 첫째 좌표가 $0$이면 $s = 0$이고 $[s : t] = [0 : 1]$이다. 그러므로 $\varphi_{I_3}$은 단사이다.

직선 $ax + by + cz = 0$ 위에 $\varphi_{I_3}([s : t])$가 있는 것은 정확히 $as^2 + bst + ct^2 = 0$일 때이다. $aU^2 + bUV + cV^2$은 $0$이 아닌 $2$차 동차다항식이므로 [[binary-forms|부정원이 둘인 동차다항식의 영점]]의 (4)의 (i)에 의해 영점이 많아야 둘이다. 따라서 이 직선 위에 있는 $C_0$의 점은 많아야 둘이다. $C_0$이 기약이 아니라 하자. [[plane-algebraic-curve|사영평면의 대수곡선]]의 (3)의 (ii)에 의해 $C_0$은 두 $1$차 동차다항식의 곱이고, (3)의 (i)에 의해 어떤 직선의 점이 모두 $C_0$ 위에 있다. [[lines-in-the-projective-plane|사영평면의 직선]]의 (4)의 (iii)에 의해 그 직선에는 점이 셋 이상 있으므로 모순이다. 따라서 $C_0$은 기약이다.

[[formal-partial-derivatives|형식적 편도함수]]의 (1)과 (2)에 의해 $\partial_XC_0 = Z$, $\partial_YC_0 = -2Y$, $\partial_ZC_0 = X$이다. $(s^2, st, t^2)$에서의 값은 $(t^2, -2st, s^2)$이고 $s^2$과 $t^2$이 모두 $0$은 아니다. 점에서 곡선의 중복도, 특이점과 접선의 (6)의 (i)에 의해 $[s^2 : st : t^2]$은 단순점이고 접선의 식은 $t^2X - 2stY + s^2Z$이다.

**(2)의 증명.** $C \circ M = cC_0$이고 $c \ne 0$이라 하자. $cC_0$은 (1)과 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (4)에 의해 기약이므로, 사영평면의 대수곡선의 (6)에 의해 $C$도 기약이다. 점에서 곡선의 중복도의 (2)의 (ii)와 (3)의 (i)에 의해, $C_0$의 단순점 $Q$에 대하여 $\mathsf{m}_{MQ}(C) = \mathsf{m}_Q(cC_0) = \mathsf{m}_Q(C_0) = 1$이다. 따라서 $C$는 단순점을 갖는다.

거꾸로 $C$가 기약이고 $P$가 $C$의 단순점이라 하자. 점에서 곡선의 중복도의 (6)의 (i)에 의해 $P$에서 $C$의 접선 $\ell$이 하나 있다. 사영변환의 (4)의 (ii)에 의해 $M_1[0 : 0 : 1] = P$이고 $M_1$이 직선 $x = 0$을 $\ell$로 옮기는 $M_1 \in GL_3(k)$가 있다. $C_1 = C \circ M_1$은 기약 이차곡선이고, 점에서 곡선의 중복도의 (3)의 (i)에 의해 $[0 : 0 : 1]$은 $C_1$의 단순점이며 그 점에서의 접선은 $x = 0$이다. $C_1(0, 0, 1) = 0$이므로 $C_1$에는 $Z^2$의 항이 없고,
$$
\begin{aligned}
C_1 = {}&\alpha XZ + \alpha' YZ + \beta X^2 \\
&+ \gamma XY + \varepsilon Y^2
\end{aligned}
$$
인 $\alpha, \alpha', \beta, \gamma, \varepsilon \in k$가 있다. $(0, 0, 1)$에서 세 편도함수의 값은 $(\alpha, \alpha', 0)$이므로, 점에서 곡선의 중복도의 (6)의 (i)에 의해 $(\alpha, \alpha') \ne (0, 0)$이고 접선의 식은 $\alpha X + \alpha' Y$이다. 이것이 $X$의 상수배이므로 $\alpha' = 0$이고 $\alpha \ne 0$이다. $\varepsilon = 0$이면 $X \mid C_1$이 되어 $C_1$이 기약이라는 것과 어긋나므로 $\varepsilon \ne 0$이다.

행이 차례로 $(1, 0, 0)$, $(0, 1, 0)$, $-\varepsilon^{-1}(\beta, \gamma, \alpha)$인 행렬을 $N$이라 하자. $Nx = 0$이면 $x_1 = x_2 = 0$이고 $\alpha x_3 = 0$이므로 $x = 0$이다. [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (4)에 의해 $N$은 가역이다. 이제
$$
\begin{aligned}
&-\varepsilon (C_0 \circ N) \\
&\ = -\varepsilon\bigl(-\varepsilon^{-1}X(\beta X + \gamma Y + \alpha Z) \\
&\qquad\qquad - Y^2\bigr) \\
&\ = C_1
\end{aligned}
$$
이다. $M = M_1N^{-1}$이라 하면 동차화의 (7)의 (i), (ii)에 의해 $C \circ M = C_1 \circ N^{-1} = -\varepsilon C_0$이므로 $M$은 $C$를 매개화한다. $N$의 셋째 열은 $-\varepsilon^{-1}\alpha(0, 0, 1)$이므로 $N[0 : 0 : 1] = [0 : 0 : 1]$이고, 따라서 $\varphi_M([0 : 1]) = M[0 : 0 : 1] = M_1[0 : 0 : 1] = P$이다.

**(3)의 (i)의 증명.** $C \circ M = cC_0$이므로 사영평면의 대수곡선의 (6)에 의해 $M$이 정하는 사영변환은 $\mathbf{Z}_{\mathbb{P}}(C_0)$을 $\mathbf{Z}_{\mathbb{P}}(C)$로 옮기고, 사영변환은 단사이다. $\varphi_M([s : t]) = M\varphi_{I_3}([s : t])$이므로 (1)에서 전단사를 얻는다. 나머지는 체 위의 사영평면의 (3)의 (iii)과 (4)에서 $\mathbb{P}^1(k)$의 점의 개수를 읽은 것이다.

**(3)의 (ii)의 증명.** $C$ 위의 점은 $C_0$ 위의 점 $Q$로 $MQ$라 쓸 수 있고, (2)의 첫 문단의 셈과 (1)에 의해 $\mathsf{m}_{MQ}(C) = \mathsf{m}_Q(C_0) = 1$이다. (2)에 의해 $C$는 기약이므로 직선의 식은 $C$를 나누지 않고, [[line-and-plane-curve|직선과 곡선의 교점]]의 (4)의 (ii)에 의해 직선 위에 있는 $C$의 점은 많아야 둘이다.

**(3)의 (iii)의 증명.** 이 문단에서 중복도는 $\ell$ 위의 $C$의 중복도이다. $\ell$의 식은 $C$를 나누지 않으므로 직선과 곡선의 교점의 (4)의 (ii)에 의해 중복도의 합은 $2$ 이하이다. $\mathsf{m}_P(C) = 1$이므로 $\ell$이 $P$에서 $C$의 접선인 것은 정확히 $P$에서의 중복도가 $2$ 이상일 때이다. 접선이면 $P$에서의 중복도가 $2$이고, 다른 점에서의 중복도는 $0$이므로 $\ell$ 위에 있는 $C$의 점은 $P$뿐이다. 접선이 아니면 $P$에서의 중복도가 $1$이고, 직선과 곡선의 교점의 (5)에 의해 중복도의 합이 $2$인 서로 다른 점의 열이 있다. 이 열에는 중복도가 $1$ 이상인 $P$ 아닌 점이 있으므로 $\ell$ 위에 $C$의 점이 둘 이상 있고, (ii)에 의해 정확히 둘이다. $C$ 위의 서로 다른 두 점 $P$, $P'$에서의 접선이 같으면 그 직선 위에 $C$의 점이 둘 있으므로 앞의 결론과 어긋난다.

**(4)의 증명.** (ㄷ)이면 (3)의 (i)에 의해 $C$ 위에 점이 셋 이상 있으므로 셋 가운데 둘이 함께 성립하지는 않는다. $C$ 위에 점이 있다고 하자. $C$가 단순점을 가지면 (2)에 의해 (ㄷ)이다. $C$ 위의 점이 모두 특이점이라 하고, $C$ 위에 서로 다른 두 점 $P$, $Q$가 있다고 하자. $\mathsf{m}_P(C) \ge 2$이고 점에서 곡선의 중복도의 (2)의 (i)에 의해 $\mathsf{m}_P(C) = 2$이다. 같은 항목의 (8)의 (i)에 의해 직선 $PQ$의 식이 $C$를 나누는데, 이것은 $C$가 기약이라는 것과 어긋난다. 따라서 이때에는 $C$ 위의 점이 하나뿐이고 (ㄴ)이다.

**(5)의 (i)의 증명.** $\theta_M$은 동차화의 (7)의 (ii)의 환 준동형과 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (8)의 (i)의 환 준동형의 합성이고, 둘 다 상수를 그대로 둔다. $X, Y, Z$에 대입하는 것이 모두 $2$차 동차다항식이므로, 전체 차수와 동차다항식의 (2)에 의해 $d$차 동차다항식 $G \circ M$의 각 항은 $2d$차 동차다항식으로 간다. 값의 등식은 여러 변수의 대입 준동형의 (8)의 (ii)와 동차화의 (7)의 (i)에서 나오고, 마지막 문장은 이 등식을 읽은 것이다.

**(5)의 (ii)의 증명.** $H = G \circ M$이라 하자. $C \circ M = cC_0$이고 $c \ne 0$이므로 동차화의 (7)의 (iv)에 의해 $C \mid G$인 것은 정확히 $C_0 \mid H$일 때이다. $H$에 $U^2, UV, V^2$을 대입한 것을 $H^*$로 쓰면 $\theta_M(G) = H^*$이다. $C_0^* = U^2V^2 - (UV)^2 = 0$이므로 $C_0 \mid H$이면 $H^* = 0$이다.

거꾸로 $H^* = 0$이라 하자. 먼저 모든 단항식 $X^aY^bZ^c$가 어떤 $E \in S$와 $a', c' \ge 0$, $b' \in \{0, 1\}$에 대하여 $C_0E + X^{a'}Y^{b'}Z^{c'}$의 꼴이라는 것을 $b$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $b \le 1$이면 $E = 0$으로 충분하다. $b \ge 2$이면 $Y^2 = XZ - C_0$이므로
$$
\begin{aligned}
X^aY^bZ^c = {}&-C_0X^aY^{b-2}Z^c \\
&+ X^{a+1}Y^{b-2}Z^{c+1}
\end{aligned}
$$
이고, 둘째 항에 귀납 가정을 쓰면 된다. $H$의 항마다 이것을 써서 더하면 $H = C_0E + A + YB$이고, $E \in S$이며 $A$, $B$는 $X^aZ^c$ 꼴의 단항식의 일차결합이다. 대입하면 $0 = H^* = A^* + UVB^*$이다. $X^aZ^c$는 $U^{2a}V^{2c}$로 가므로, 서로 다른 단항식은 서로 다른 단항식으로 가고, $A^*$에는 $U$의 지수가 짝수인 항만, $UVB^*$에는 홀수인 항만 있다. 합이 $0$이므로 $A^* = 0$이고 $UVB^* = 0$이며, 두 다항식의 계수는 각각 $A$, $B$의 계수이다. 따라서 $A = B = 0$이고 $C_0 \mid H$이다.

**(5)의 (iii)의 증명.** (ii)에 의해 $\theta_M(G)$는 $0$이 아닌 $2d$차 동차다항식이므로 부정원이 둘인 동차다항식의 영점의 (4)의 (i)에 의해 영점이 많아야 $2d$개이다. (3)의 (i)과 (5)의 (i)에 의해 $\varphi_M$은 이 영점 전체를 $C$와 $G$ 위에 모두 있는 점 전체로 일대일로 옮긴다.

**(5)의 (iv)의 증명.** (3)의 (i)에 의해 $\varphi_M(p) \ne \varphi_M(q)$이므로 직선이 정해진다. $C \nmid L$이므로 (ii)에 의해 $\theta_M(L)$은 $0$이 아닌 $2$차 동차다항식이고, (i)에 의해 $p$와 $q$를 영점으로 갖는다. 부정원이 둘인 동차다항식의 영점의 (4)의 (i)에 의해 $\lambda_p\lambda_q$는 $\theta_M(L)$을 나누고, 차수가 같으므로 몫은 $0$이 아닌 상수이다.
:::

## 예시와 반례

:::example[x² + xy + y² = z² 의 정수해 만들기]
$C = X^2 + XY + Y^2 - Z^2$과, 행이 차례로 $(1, 0, -1)$, $(0, 2, 1)$, $(1, 1, 1)$인 행렬 $M$을 봅시다. $\det M = 3$이고, 계산하면 $C \circ M = -3C_0$입니다. 따라서 $k$의 [[characteristic-of-a-ring|표수]]가 $3$이 아니면 $M$은 $C$를 매개화하고
$$
\begin{aligned}
&\varphi_M([s : t]) \\
&= [s^2 - t^2 : 2st + t^2 : s^2 + st + t^2]
\end{aligned}
$$
입니다. $k = \mathbb{Q}$에서 $[s : t] = [2 : 1]$은 $[3 : 5 : 7]$을, $[3 : 1]$은 $[8 : 7 : 13]$을 줍니다. 실제로 $9 + 15 + 25 = 49$이고 $64 + 56 + 49 = 169$입니다. (3)의 (i)에 의해 $C$ 위의 유리수점은 모두 이렇게 나옵니다. 표수가 $3$이면 $X^2 + XY + Y^2 = (X - Y)^2$이므로 $C$는 $X - Y - Z$와 $X - Y + Z$의 곱이고 기약이 아닙니다.
:::

:::example[원소가 두 개나 세 개인 체에서의 XZ − Y²]
$k = \mathbb{Z}_2$이면 $C_0$ 위의 점은 $[1 : 0 : 0]$, $[1 : 1 : 1]$, $[0 : 0 : 1]$ 셋이고 접선은 차례로 $z = 0$, $x + z = 0$, $x = 0$입니다. $2 = 0$이어서 세 접선이 모두 $[0 : 1 : 0]$을 지납니다. $k = \mathbb{Z}_3$이면 점은 $[1 : 0 : 0]$, $[1 : 1 : 1]$, $[1 : 2 : 1]$, $[0 : 0 : 1]$ 넷이고 어느 셋도 한 직선 위에 있지 않습니다. 접선은 차례로 $z = 0$, $x + y + z = 0$, $x + 2y + z = 0$, $x = 0$이고, 이번에는 어느 세 접선도 한 점을 지나지 않습니다.
:::

:::counterexample[점이 없거나 하나뿐인 기약 이차곡선]
$\mathbb{R}$ 위의 $X^2 + Y^2 + Z^2$은 기약이고 그 위에 점이 없으므로 (4)의 (ㄱ)입니다. $\mathbb{R}$ 위의 $X^2 + Y^2$은 기약이고 그 위의 점은 $[0 : 0 : 1]$ 하나이므로 (ㄴ)입니다([[points-of-a-plane-curve|곡선의 점의 집합과 다항식]]의 (4)). 유한체에서도 (ㄴ)이 나옵니다. $\mathbb{Z}_2$ 위의 $X^2 + XY + Y^2$은 $(x, y) \ne (0, 0)$이면 값이 $1$이므로 그 위의 점은 $[0 : 0 : 1]$ 하나입니다. 직선에는 점이 셋 있으므로 이것은 두 직선의 식의 곱이 아니고, 따라서 기약입니다. 이런 곡선을 매개화하는 행렬은 없습니다. (2)의 "단순점을 갖는다"를 뺄 수 없는 까닭입니다.
:::

:::counterexample[단순점은 있지만 기약이 아닌 XZ]
이차곡선 $XZ$의 $[1 : 0 : 0]$에서 세 편도함수의 값은 $(0, 0, 1)$이므로 이 점은 단순점입니다. 그런데 $[1 : 0 : 0]$, $[0 : 1 : 0]$, $[1 : 1 : 0]$은 모두 $XZ$ 위에 있고 한 직선 $z = 0$ 위에 있으므로, (3)의 (ii)에 의해 $XZ$를 매개화하는 행렬은 없습니다. (2)의 "기약"도 뺄 수 없습니다.
:::

## 확인 질문

:::check[실수 위에서 직선 $ax + by + cz = 0$이 곡선 $XZ - Y^2$과 만나는 점의 개수는 $a, b, c$로 어떻게 정해집니까?]
$[s^2 : st : t^2]$이 이 직선 위에 있는 것은 $as^2 + bst + ct^2 = 0$일 때이므로, $aU^2 + bUV + cV^2$의 영점의 개수입니다. $b^2 - 4ac$가 양수이면 둘, $0$이면 하나, 음수이면 없습니다. 하나일 때 그 직선은 (3)의 (iii)에 의해 접선입니다. 예컨대 $x + z = 0$은 $C_0$과 만나지 않고, $x - 2y + z = 0$은 $[1 : 1 : 1]$에서의 접선입니다.
:::

:::check[(5)의 (ii)의 증명에서 $U$의 지수의 홀짝을 보지 않고, $H$가 $C_0$ 위의 모든 점에서 $0$이라는 것만으로 $C_0 \mid H$라 할 수 있습니까?]
$k$가 유한집합이면 할 수 없습니다. 원소가 $q$개인 체에서 $X^qY - XY^q$은 $\mathbb{P}^2(k)$의 모든 점에서 $0$이므로 $C_0$ 위의 점에서도 $0$입니다. 그런데 매개식을 넣으면 $U^{2q+1}V - U^{q+2}V^q$이고, $q \ge 2$이면 $2q + 1 \ne q + 2$이므로 이것은 $0$이 아닌 다항식입니다. 따라서 $C_0$은 $X^qY - XY^q$을 나누지 않습니다. (ii)는 값이 아니라 다항식 $\theta_M(G)$가 $0$인지를 묻습니다.
:::
