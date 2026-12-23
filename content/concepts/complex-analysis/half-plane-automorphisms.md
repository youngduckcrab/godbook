---
title: 상반평면의 쌍정칙 자기동형
title_en: Automorphisms of the Upper Half-Plane
aliases: [상반평면의 자기동형, 상반평면의 자기동형군, automorphisms of the upper half-plane, "PSL(2, R)"]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "상반평면의 쌍정칙 자기동형은 성분이 실수이고 행렬식이 1 인 2 × 2 행렬이 주는 일차 분수함수뿐이고, 행렬은 부호를 빼고 하나로 정해진다. 점 i 를 고정하는 것은 회전행렬이 주는 것이다. 상반평면을 자신 안으로 보내는 정칙함수에 대한 슈바르츠–픽 부등식도 얻는다."
requires: [biholomorphic-function, schwarz-lemma, disk-automorphisms, cayley-transform, moebius-transformation, extended-complex-plane, generalized-circle, moebius-transformations-preserve-circles, three-points-determine-a-moebius-transformation, upper-half-plane, special-linear-group, rotation-group, moebius-action-on-upper-half-plane, unit-circle-parametrization, addition-law-of-complex-exponential, cosine-and-sine, complex-derivative, complex-derivative-rules, group-homomorphism, first-isomorphism-theorem, complex-number, complex-field, complex-conjugate, modulus-of-complex-number]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "3.5.2 소절 Automorphisms of the disc, Exercise 3.5.7 (p.89); 3.5.1 소절 Schwarz's lemma, Exercise 3.5.2 (p.87)"
    checked: original
    note: "Exercise 3.5.7 은 상반평면의 자기동형이 실수 a, b, c, d 와 ad − bc > 0 인 (az + b)/(cz + d) 꼴임을 보이게 하는 문제로 (2)에 해당한다. Exercise 3.5.2 는 f(i) = i 인 정칙함수 f 에 대한 (6)의 두 부등식이다. 이 항목은 점 w 를 아무 데나 두고 등호가 서는 경우를 함께 적었다."
  - ref: mathlib4-complex-analysis
    loc: "Mathlib/Analysis/Complex/UpperHalfPlane/MoebiusAction.lean:180–182, 220–221, 231–233, 342–344, 361–363, 375–377"
    checked: original
    note: "출처는 행렬식이 0 이 아닌 실행렬의 작용으로 다루고, 행렬식이 음수이면 켤레를 함께 취한다(:180–182). i 를 z 로 보내는 행렬 toSL2R(:342–344)이 (4)의 행렬 A_p 이고, 추이적이라는 것이 :361–363, 행렬 −g 가 g 와 같이 작용한다는 것이 :231–233, 허수부의 식이 :220–221 이다. 행렬 J 가 z 를 −z̄ 로 보낸다는 것(:375–377)은 반례 '정칙이 아닌 전단사 $-\\overline{z}$'의 함수와 같다."
  - ref: fornaess-complex-dynamics
    loc: "Lemma 3.7 앞의 문단 (pp.28–29)"
    checked: original
    note: "원판의 자기동형을 상반평면으로 옮겨 실수 계수의 (az + b)/(cz + d) 로 쓰고, 원판 안에 고정점이 없는 경우를 무한원점이 고정되는 Az + B 로 바꾸어 다룬다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 쌍정칙 자기동형과 그 군 $\operatorname{Bih}(\mathfrak{H})$는 [[biholomorphic-function|쌍정칙 함수]], $SL_2(\mathbb{R})$는 [[special-linear-group|특수선형군]], 미분계수는 [[complex-derivative|복소 미분]]의 것이다. 확장된 복소평면의 점 $\jmath(z) = [z : 1]$과 $[1 : 0]$은 [[extended-complex-plane|확장된 복소평면]], $\mathbb{P}^1(\mathbb{C})$의 원과 그 두 쪽은 [[generalized-circle|ℙ¹(ℂ) 의 원]], 행렬 $N \in GL_2(\mathbb{C})$가 정하는 변환은 [[moebius-transformation|뫼비우스 변환]]의 것이다. $\cos$과 $\sin$은 [[cosine-and-sine|코사인과 사인]]의 것이다. 복소수는 [[complex-number]], 켤레와 절댓값은 [[complex-conjugate]]와 [[modulus-of-complex-number]]의 것이고, 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의 것이다. 실수를 성분으로 하는 행렬도 이 약속대로 복소수를 성분으로 하는 행렬로 본다.

$a$, $b$, $c$, $d$가 실수이고 $ad - bc > 0$이면 $c$, $d$가 둘 다 $0$은 아니므로, [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]]의 (1)에 의해 $\mathfrak{H}$의 모든 점 $z$에서 $cz + d \ne 0$이다. 행렬 $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$에 대하여 $z \in \mathfrak{H}$에서의 값이
$$
h_A(z) = \frac{az + b}{cz + d}
$$
인 함수를 $h_A$로 쓴다.

다음이 성립한다.

1. (실수 행렬이 주는 함수) $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$의 성분이 실수이고 $\det A > 0$이면 $h_A \in \operatorname{Bih}(\mathfrak{H})$이고, $\mathfrak{H}$의 모든 $z$에서
   $$
   \begin{aligned}
   \operatorname{Im} h_A(z) &= \frac{\det A \cdot \operatorname{Im} z}{|cz + d|^2}, \\
   h_A'(z) &= \frac{\det A}{(cz + d)^2}
   \end{aligned}
   $$
   이다. $s = 1/\sqrt{\det A}$로 두면 $sA \in SL_2(\mathbb{R})$이고 $h_{sA} = h_A$이다.
2. (**모든 자기동형**)
   $$
   \operatorname{Bih}(\mathfrak{H}) = \{h_A : A \in SL_2(\mathbb{R})\}
   $$
   이다.
3. (군) $A$, $B \in SL_2(\mathbb{R})$이면 $h_{AB} = h_A \circ h_B$이고, $h_A = h_B$인 것은 정확히 $B = A$이거나 $B = -A$일 때이다. 따라서 $A$에 $h_A$를 대응시키는 함수는 전사인 [[group-homomorphism|군 준동형]]이고
   $$
   SL_2(\mathbb{R})/\{I_2, -I_2\} \cong \operatorname{Bih}(\mathfrak{H})
   $$
   이다. $A$의 성분이 정수이면 $h_A(z)$는 상반평면 위의 SL₂(ℤ) 의 작용의 $A \cdot z$이다.
4. (점을 옮기기) $p = x + yi \in \mathfrak{H}$($x$, $y$는 실수이고 $y > 0$)이고
   $$
   A_p = \begin{pmatrix} \sqrt{y} & x/\sqrt{y} \\ 0 & 1/\sqrt{y} \end{pmatrix}
   $$
   이면 $A_p \in SL_2(\mathbb{R})$이고 $h_{A_p}(z) = yz + x$, $h_{A_p}(i) = p$이다. 따라서 $\mathfrak{H}$의 어느 점도 $\operatorname{Bih}(\mathfrak{H})$의 원소로 다른 어느 점으로 보낼 수 있다.
5. ($i$를 고정하는 자기동형) $A \in SL_2(\mathbb{R})$에 대하여 $h_A(i) = i$인 것은 정확히
   $$
   A = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}
   $$
   인 실수 $\theta$가 있을 때이다. 이때 $h_A'(i) = \exp(-2i\theta)$이다.
6. (**상반평면의 슈바르츠–픽 부등식**) $f : \mathfrak{H} \to \mathfrak{H}$가 정칙함수이면 $\mathfrak{H}$의 모든 $z$, $w$에서
   $$
   \begin{aligned}
   \left|\frac{f(z) - f(w)}{f(z) - \overline{f(w)}}\right| &\le \left|\frac{z - w}{z - \overline{w}}\right|, \\
   |f'(z)| &\le \frac{\operatorname{Im} f(z)}{\operatorname{Im} z}
   \end{aligned}
   $$
   이다. $z \ne w$인 한 쌍의 점에서 첫째가 등식이거나 한 점에서 둘째가 등식이면 $f \in \operatorname{Bih}(\mathfrak{H})$이다. 거꾸로 $f \in \operatorname{Bih}(\mathfrak{H})$이면 두 식은 언제나 등식이다.
7. (무한원점까지 보기) $E = \{\jmath(t) : t \in \mathbb{R}\} \cup \{[1 : 0]\}$으로 두자. $N \in GL_2(\mathbb{C})$에 대하여 다음 셋은 같은 말이다.
   - (i) $N$이 정하는 변환이 집합 $\{\jmath(z) : z \in \mathfrak{H}\}$를 자신으로 보내는 전단사를 준다.
   - (ii) $N = \lambda A$인 복소수 $\lambda \ne 0$과 $A \in SL_2(\mathbb{R})$가 있다.
   - (iii) $N$이 정하는 변환이 $E$를 $E$로 보내고 $\jmath(i)$를 $\mathfrak{H}$의 어떤 점 $q$에 대한 $\jmath(q)$로 보낸다.
:::

:::english
The automorphisms of the upper half-plane are exactly the functions with value $(az + b)/(cz + d)$ at $z$, with real $a, b, c, d$ and $ad - bc = 1$; the matrix is determined up to sign. The automorphisms fixing $i$ come from the rotation matrices. A holomorphic self-map $f$ of the half-plane satisfies $|f'(z)| \le \operatorname{Im} f(z)/\operatorname{Im} z$, with equality at one point only if $f$ is an automorphism.
:::

## 직관

상반평면과 원판은 [[cayley-transform|케일리 변환]]으로 이어져 있으므로, 원판의 자기동형을 알면 상반평면의 자기동형도 압니다. 그런데 상반평면에서는 답이 더 보기 좋습니다. 계수가 실수라는 조건 하나로 적히기 때문입니다. 계수가 실수이면 실수는 실수로 가므로 가장자리인 실수축이 자신으로 가고, 행렬식이 양수이면 위쪽이 위쪽으로 갑니다.

자기동형의 짜임도 눈에 보입니다. $yz + x$는 상반평면의 크기를 바꾸고 옆으로 미는 함수이고, 이것만으로 $i$를 어느 점으로나 보낼 수 있습니다. 남는 것은 $i$를 고정하는 자기동형인데, 케일리 변환으로 옮기면 원판을 중심을 축으로 돌리는 함수입니다. 상반평면에서는 회전행렬이 그 일을 합니다. 행렬의 각이 $\theta$이면 $i$에서의 미분계수의 편각은 $-2\theta$여서, 행렬이 반 바퀴 돌면 함수는 제자리로 돌아옵니다. 행렬이 부호만큼 남는 까닭입니다.

(6)의 둘째 부등식은 $\operatorname{Im}$이 길이의 잣대가 된다고 말합니다. 점 $z$ 가까이의 짧은 길이를 $\operatorname{Im} z$로 나누어 재면, 상반평면을 자신 안으로 보내는 정칙함수는 그 길이를 늘리지 않습니다.

## 증명

:::idea
(1)은 셈이다. (2)는 $f \in \operatorname{Bih}(\mathfrak{H})$에 (4)의 함수를 합성해 $i$를 고정하게 만든 뒤, 케일리 변환으로 원판에 옮겨 [[disk-automorphisms|단위 원판의 쌍정칙 자기동형]]의 (3)을 쓴다. (6)은 [[schwarz-lemma|슈바르츠 보조정리]]를 옮긴 것이다.
:::

:::hint
$i$를 고정하는 자기동형은 원판에서 어떤 $\lambda$를 곱하는 함수가 된다. 그 $\lambda$는 $i$에서의 미분계수와 같다. $\exp(-2i\theta) = \lambda$인 $\theta$를 잡아라.
:::

:::proof
**(1)** $z \in \mathfrak{H}$라 하자. 분자와 분모에 $\overline{cz + d} = c\overline{z} + d$를 곱하면
$$
h_A(z) = \frac{(az + b)(c\overline{z} + d)}{|cz + d|^2}
$$
이고, 분자는 $ac|z|^2 + bd + adz + bc\overline{z}$이므로 그 허수부는 $(ad - bc)\operatorname{Im} z$이다. 이것이 첫 식이고, 따라서 $h_A(z) \in \mathfrak{H}$이다. 뫼비우스 변환의 (6)에 의해 $h_A$는 단사인 정칙함수이고 도함수는 적힌 것과 같다. $A' = \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$도 성분이 실수이고 $\det A' = \det A > 0$이므로 $h_{A'} : \mathfrak{H} \to \mathfrak{H}$가 있다. 뫼비우스 변환의 (1)의 (i)과 (2)에 의해 $\mathfrak{H}$의 모든 $z$에서
$$
\jmath(h_A(h_{A'}(z))) = A(A'\jmath(z)) = \jmath(z)
$$
이다. $\jmath$는 단사이므로 $h_A \circ h_{A'}$은 항등함수이고, $h_A : \mathfrak{H} \to \mathfrak{H}$는 전사이다. 그러므로 $h_A \in \operatorname{Bih}(\mathfrak{H})$이다. $\det(sA) = s^2\det A = 1$이고, 분자와 분모에 $s$를 곱해도 값은 같으므로 $h_{sA} = h_A$이다.

**(4)** $\det A_p = 1$이고 $h_{A_p}(z) = \sqrt{y}\,(\sqrt{y}\,z + x/\sqrt{y}) = yz + x$이므로 $h_{A_p}(i) = x + yi = p$이다. $q \in \mathfrak{H}$이면 $h_{A_q} \circ h_{A_p}^{-1}$은 $p$를 $q$로 보낸다.

**(5)** $h_A(i) = i$인 것은 정확히 $ai + b = i(ci + d) = -c + di$일 때, 곧 $a = d$이고 $b = -c$일 때이다. 이때 $1 = ad - bc = a^2 + c^2$이므로 $a + ci \in \mathbb{T}$이고, [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (4)에 의해 $a = \cos\theta$, $c = \sin\theta$인 실수 $\theta$가 있다. 거꾸로 적힌 행렬은 성분이 실수이고 $(\cos\theta)^2 + (\sin\theta)^2 = 1$이므로 $SL_2(\mathbb{R})$의 원소이며 $a = d$, $b = -c$이다(이 행렬 전체는 [[rotation-group|직교군과 회전군]]의 (4)의 $\operatorname{SO}(2)$이다). (1)에 의해
$$
\begin{aligned}
h_A'(i) &= \frac{1}{(\cos\theta + i\sin\theta)^2} \\
&= \exp(-2i\theta)
\end{aligned}
$$
이다. 마지막 등식은 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (3)이다.

**(2)** (1)에 의해 오른쪽은 왼쪽에 포함된다. $f \in \operatorname{Bih}(\mathfrak{H})$라 하고 $p = f(i)$, $g = h_{A_p}^{-1} \circ f$로 두자. $g \in \operatorname{Bih}(\mathfrak{H})$이고 $g(i) = i$이다. $C : \mathfrak{H} \to \mathbb{D}$를 케일리 변환이 주는 쌍정칙 함수라 하자(케일리 변환의 (3)). $C(i) = 0$이다. $k \in \operatorname{Bih}(\mathfrak{H})$이고 $k(i) = i$이면 $\widetilde{k} = C \circ k \circ C^{-1}$은 [[biholomorphic-function|쌍정칙 함수]]의 (6)에 의해 $\operatorname{Bih}(\mathbb{D})$의 원소이고 $\widetilde{k}(0) = 0$이다. 원판의 자기동형의 (3)에 의해 $\widetilde{k}$는 $|\lambda| = 1$인 어떤 $\lambda$를 곱하는 함수이다. $\widetilde{k} \circ C = C \circ k$를 $i$에서 미분하면 [[complex-derivative-rules|복소 미분의 법칙]]의 (5)에 의해 $\lambda C'(i) = C'(i)k'(i)$이고, $C'(i) \ne 0$이므로 $\lambda = k'(i)$이다. 그러므로 $k$는 $k'(i)$로 정해진다. 곧 $k_1$, $k_2 \in \operatorname{Bih}(\mathfrak{H})$가 $i$를 고정하고 $k_1'(i) = k_2'(i)$이면 $k_1 = k_2$이다.

이제 $\lambda = g'(i)$로 두면 $|\lambda| = 1$이다. 원 𝕋 의 매개화의 (4)에 의해 $\exp(i\alpha) = \lambda$인 실수 $\alpha$가 있다. $\theta = -\alpha/2$로 두고 (5)의 행렬을 $R$이라 하면 $h_R(i) = i$이고 $h_R'(i) = \exp(-2i\theta) = \lambda$이다. 따라서 $g = h_R$이고 $f = h_{A_p} \circ h_R$이다. (3)의 첫 등식에 의해 $f = h_{A_pR}$이고 $A_pR \in SL_2(\mathbb{R})$이다.

**(3)** 뫼비우스 변환의 (1)의 (i)과 (2)에 의해 $\jmath(h_A(h_B(z))) = A(B\jmath(z)) = (AB)\jmath(z) = \jmath(h_{AB}(z))$이고 $\jmath$는 단사이다. 이것이 첫 등식이고, (2)의 증명은 이 등식만 썼다. $h_A = h_B$라 하자. $A$와 $B$가 정하는 뫼비우스 변환의 값은 $\{\jmath(z) : z \in \mathfrak{H}\}$에서 같으므로, [[three-points-determine-a-moebius-transformation|세 점의 값이 뫼비우스 변환을 정한다]]의 (3)에 의해 두 변환은 같다. $\det A = \det B = 1$이므로 뫼비우스 변환의 (4)에 의해 $B$는 $A$이거나 $-A$이다. 거꾸로 $h_{-A} = h_A$는 정의에서 바로 나온다.

(1)과 첫 등식에 의해 $A$에 $h_A$를 대응시키는 함수 $SL_2(\mathbb{R}) \to \operatorname{Bih}(\mathfrak{H})$는 준동형이고, (2)에 의해 전사이다. 핵은 $h_A = h_{I_2}$인 $A$ 전체, 곧 $\{I_2, -I_2\}$이므로 [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 동형을 얻는다. 마지막 문장은 작용의 정의에서 $\gamma = A$로 둔 식이 $h_A$의 식과 같다는 것이다.

**(6)** $w \in \mathfrak{H}$라 하고 $q = f(w)$로 두자. 케일리 변환의 (1)의 쌍정칙 함수 $\operatorname{Cay}_w$, $\operatorname{Cay}_q : \mathfrak{H} \to \mathbb{D}$를 써서
$$
F = \operatorname{Cay}_q \circ f \circ \operatorname{Cay}_w^{-1}
$$
로 두면 $F : \mathbb{D} \to \mathbb{D}$는 정칙함수이고 $F(0) = \operatorname{Cay}_q(f(w)) = 0$이다. 슈바르츠 보조정리의 (1)을 $u = \operatorname{Cay}_w(z)$에서 쓰면 $|\operatorname{Cay}_q(f(z))| \le |\operatorname{Cay}_w(z)|$이고, 이것이 첫째 부등식이다. 또 $F \circ \operatorname{Cay}_w = \operatorname{Cay}_q \circ f$를 $w$에서 미분하면 $F'(0)\operatorname{Cay}_w'(w) = \operatorname{Cay}_q'(q)f'(w)$이다. 케일리 변환의 (1)에 의해 $|\operatorname{Cay}_w'(w)| = 1/(2\operatorname{Im} w)$이고 $|\operatorname{Cay}_q'(q)| = 1/(2\operatorname{Im} q)$이므로
$$
|F'(0)| = \frac{\operatorname{Im} w}{\operatorname{Im} f(w)}\,|f'(w)|
$$
이다. $|F'(0)| \le 1$이므로 $w$에서 둘째 부등식이 성립한다. $w$는 아무 점이다.

$z \ne w$에서 첫째가 등식이면 $u = \operatorname{Cay}_w(z) \ne 0$이고 $|F(u)| = |u|$이다. $w$에서 둘째가 등식이면 $|F'(0)| = 1$이다. 어느 경우든 슈바르츠 보조정리의 (2)에 의해 $F$는 $|\lambda| = 1$인 $\lambda$를 곱하는 함수이므로 $F \in \operatorname{Bih}(\mathbb{D})$이고, $f = \operatorname{Cay}_q^{-1} \circ F \circ \operatorname{Cay}_w$는 쌍정칙 함수의 (2)에 의해 $\operatorname{Bih}(\mathfrak{H})$의 원소이다.

거꾸로 $f \in \operatorname{Bih}(\mathfrak{H})$이면 $F \in \operatorname{Bih}(\mathbb{D})$이고 $F(0) = 0$이므로, 원판의 자기동형의 (3)에 의해 $F$는 $|\lambda| = 1$인 $\lambda$를 곱하는 함수이다. 따라서 $|F(u)| = |u|$이고 $|F'(0)| = 1$이며, 위의 식에서 두 식은 등식이다.

**(7)** *(i)이면 (ii)이다.* $z \in \mathfrak{H}$이면 $N\jmath(z) \ne [1 : 0]$이므로, 뫼비우스 변환의 (1)에 의해 분모가 $0$이 아니고 $N\jmath(z) = \jmath(f(z))$인 함수 $f$가 $\mathfrak{H}$ 위에 정해진다. 같은 항목의 (6)과 (i)에 의해 $f \in \operatorname{Bih}(\mathfrak{H})$이다. (2)에 의해 $f = h_A$인 $A \in SL_2(\mathbb{R})$가 있다. $N$과 $A$가 정하는 두 변환은 $\{\jmath(z) : z \in \mathfrak{H}\}$에서 같으므로 세 점의 값이 뫼비우스 변환을 정한다의 (3)에 의해 같고, 뫼비우스 변환의 (3)에 의해 $N = \lambda A$인 $\lambda \ne 0$이 있다.

*(ii)이면 (iii)이다.* 뫼비우스 변환의 (3)에 의해 $N = A$라 해도 된다. 성분이 실수이므로 뫼비우스 변환의 (1)에 의해 $E$의 점은 $E$의 점으로 간다. $E$는 ℙ¹(ℂ) 의 원의 (6)에 의해 $\mathbb{P}^1(\mathbb{C})$의 원이고, 서로 다른 세 점 $\jmath(0)$, $\jmath(1)$, $[1 : 0]$의 상은 $E$의 서로 다른 세 점이다. [[moebius-transformations-preserve-circles|뫼비우스 변환은 원을 원으로 보낸다]]의 (1)에 의해 $E$의 상도 $\mathbb{P}^1(\mathbb{C})$의 원이고, 이 세 점을 품는다. 같은 항목의 (3)에 의해 그런 원은 하나뿐이므로 $E$의 상은 $E$이다. $\jmath(i)$는 $\jmath(h_A(i))$로 가고 $h_A(i) \in \mathfrak{H}$이다.

*(iii)이면 (i)이다.* ℙ¹(ℂ) 의 원의 (6)과 (4)에 의해 $\{\jmath(z) : z \in \mathfrak{H}\}$는 $E$의 한쪽이다. 뫼비우스 변환은 원을 원으로 보낸다의 (2)에 의해 $N$이 정하는 변환은 $E$의 두 쪽을 $E$의 두 쪽으로 보낸다. $\jmath(i)$의 상이 $\{\jmath(z) : z \in \mathfrak{H}\}$에 있으므로 이 쪽은 자신으로 간다.
:::

## 예시와 반례

:::example[$-1/z$]
$A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$이면 $h_A(z) = -1/z$입니다. (5)에서 $\theta = \pi/2$로 둔 행렬이고, $h_A(i) = i$이며 $h_A'(i) = \exp(-i\pi) = -1$입니다. $A^2 = -I_2$이므로 (3)에 의해 $h_A \circ h_A$는 항등함수입니다. $h_A(2i) = i/2$이고, (1)의 첫 식으로 셈해도 $\operatorname{Im} h_A(2i) = 2/|2i|^2 = 1/2$입니다.
:::

:::example[$i$와 $2i$를 맞바꾸는 자기동형]
$h(z) = -2/z$는 $\begin{pmatrix} 0 & -2 \\ 1 & 0 \end{pmatrix}$이 주는 함수입니다. 행렬식이 $2$이므로 (1)에 의해 $\operatorname{Bih}(\mathfrak{H})$의 원소입니다. $h(i) = 2i$이고 $h(2i) = i$입니다. 행렬식이 $1$인 행렬로 쓰려면 $1/\sqrt{2}$을 곱합니다.
:::

:::counterexample[행렬식이 음수일 때]
$1/z$은 행렬 $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$에서 나오고 성분은 모두 실수이지만 행렬식이 $-1$입니다. $i$가 $-i$로 가므로 $\mathfrak{H}$의 자기동형이 아닙니다. 이 변환은 (7)의 $E$를 $E$로 보내지만 두 쪽을 맞바꿉니다. (7)의 (iii)에서 $\jmath(i)$의 상을 함께 말한 까닭입니다.
:::

:::counterexample[정칙이 아닌 전단사 $-\overline{z}$]
$z$에서의 값이 $-\overline{z}$인 함수는 $\mathfrak{H}$에서 $\mathfrak{H}$로의 전단사이고 $\operatorname{Im}(-\overline{z}) = \operatorname{Im} z$입니다. $i$와 $2i$를 모두 고정하지만 항등함수가 아닙니다. $i$를 고정하는 (5)의 행렬에서 $h_A(2i) = 2i$이려면 $2i\cos\theta - \sin\theta = 2i(2i\sin\theta + \cos\theta)$, 곧 $\sin\theta = 0$이어야 하므로, (2)의 원소 가운데 두 점을 모두 고정하는 것은 항등함수뿐입니다. 그래서 이 함수는 (2)의 꼴이 아니고, 따라서 정칙함수가 아닙니다.
:::

:::counterexample[자기동형이 아닌 $z + i$]
$f(z) = z + i$는 $\mathfrak{H}$에서 $\mathfrak{H}$로 가는 단사인 정칙함수입니다. 값의 허수부가 $1$보다 크므로 전사가 아니고, (6)의 둘째 식은 $1 < (\operatorname{Im} z + 1)/\operatorname{Im} z$로 어느 점에서도 등식이 아닙니다. 성분에 실수가 아닌 수가 있다는 것만 보고 자기동형이 아니라고 하면 안 됩니다. 행렬 $\begin{pmatrix} i & 2i \\ 0 & i \end{pmatrix}$는 자기동형 $z + 2$를 줍니다.
:::

## 확인 질문

:::check[$f \in \operatorname{Bih}(\mathfrak{H})$이고 $f(i) = i$, $f'(i) = i$이면 $f$는 무엇입니까?]
(5)에서 $\exp(-2i\theta) = i$이면 되므로 $\theta = -\pi/4$로 둡니다. $\cos\theta = \sqrt{2}/2$, $\sin\theta = -\sqrt{2}/2$이므로 약분하면 $f(z) = (z + 1)/(1 - z)$입니다. $f(i) = (1 + i)/(1 - i) = i$이고 $f'(i) = 2/(1 - i)^2 = i$입니다. (2)의 증명에서 본 대로 $i$를 고정하는 자기동형은 $i$에서의 미분계수로 정해지므로 다른 답은 없습니다.
:::

:::check[정칙함수 $f : \mathfrak{H} \to \mathfrak{H}$가 $f(i) = 3i$이면 $|f'(i)|$은 얼마까지 클 수 있습니까?]
(6)에 의해 $|f'(i)| \le 3$이고, $f(z) = 3z$에서 $3$이 됩니다. $f$가 값이 $3i$인 상수함수이면 $0$입니다.
:::
