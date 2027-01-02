---
title: 닫힌 다양체의 푸앵카레 쌍대성
title_en: Poincaré Duality for Closed Topological Manifolds
aliases: [푸앵카레 쌍대성, 위상다양체의 푸앵카레 쌍대성, 교차 형식, 컵곱 짝짓기, 닫힌 다양체 사이 사상의 차수, Poincaré duality, cup product pairing, degree of a map between closed oriented manifolds]
kind: theorem
proof: full
field: algebraic-topology
msc: ["57P10", "55M05", "55M25"]
level: grad
summary: 방향을 준 닫힌 다양체에서 기본류와의 캡곱은 코호몰로지와 호몰로지를 잇는 동형사상이다. 이것을 컵곱의 짝짓기로 옮겨 적으면 체 계수에서는 비퇴화이고 정수 계수에서는 꼬임을 나눈 뒤 행렬식이 1 이나 −1 인 짝짓기가 된다. 베티 수와 꼬임의 대칭, 오일러 지표의 제약을 얻고, 방향을 준 연결인 닫힌 다양체 사이 사상의 차수를 정의하여 한 점의 역상에서 세는 공식을 증명한다.
requires: [module, topological-manifold, orientation-of-a-topological-manifold, singular-cohomology, cup-product, cap-product, module-of-homomorphisms, torsion-submodule, field, independence-and-basis-of-modules, torsion-free-finitely-generated-module-is-free, compact-manifold-is-a-retract-of-a-finite-complex, degree-of-a-sphere-map, local-degree, duality-for-compact-subsets, cech-cohomology-of-a-compact-subset, graded-commutativity-of-cup-product, universal-coefficient-theorem-for-cohomology, rank-of-free-module-over-a-domain, integer-matrix-inverse, singular-homology-and-path-components, determinant-and-invertibility, determinant-of-transpose, homotopy-invariance-of-singular-homology, singular-homology-of-sphere-maps, kunneth-examples, orbit-space-examples, homology-of-lens-spaces, homology-of-projective-spaces, finite-cw-complex, homotopy-equivalence]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "32 Cap product and “Čech” cohomology, p. 94, Theorem 32.2; 37 Covering spaces and Poincaré duality, p. 111, Theorem 37.5, Corollary 37.7; 38 Applications, pp. 113–114; 30절, Theorem 30.2, p. 86, Example 30.3, p. 87"
    checked: original
    note: "(1)은 Corollary 37.7 이고, 상대 쌍대성에서 얻는 것도 출처와 같다. (2)와 (3)의 a ⊗ b 를 ⟨a ∪ b, [M]⟩ 으로 보내는 짝짓기는 pp. 113–114 의 것이다. 출처는 이것이 perfect pairing 이라고 적고, 이 항목은 두 쪽의 준동형이 동형사상이라는 말로 풀어 평가 준동형과 캡곱의 합성으로 증명한다. 평가 준동형이 동형사상이라는 데에는 닫힌 다양체가 유한 CW 복합체의 수축이라는 것을 쓴다. Theorem 30.2 는 법 2 계수에서 기본류가 하나 있고 짝짓기가 perfect 라는 것으로 (2)에서 F = ℤ₂ 인 경우이고, Example 30.3 의 원환면은 예 '원환면의 컵곱'과 같은 대상이다."
  - ref: chen-napkin
    loc: "Application of cohomology 장, tex/homology/cup-product.tex:24–50, 1003–1020"
    checked: original
    note: "출처는 매끄러운 다양체로 진술하고 베티 수의 대칭과 실사영공간의 방향을 연습문제로 둔다. 이 항목은 위상다양체에서 베티 수의 대칭을 (4)로 증명한다. 실사영공간의 방향은 '위상다양체의 방향과 기본류' 항목의 (7)에 있다."
  - ref: martelli-geometric-topology
    loc: "1.6.2. Dualities, pp.35–36, 1.6.3. Intersection form, pp.36–37; 9.1.1. Integral homology, Proposition 9.1.1, pp.269–270; 9.1.3. The boundary, Proposition 9.1.2 의 증명, p.270"
    checked: original
    note: "1.6.2 소절은 경계가 있을 수 있는 다양체의 쌍대성을 증명 없이 적고 경계가 없을 때를 푸앵카레 쌍대성이라 부른다. 1.6.3 소절은 그것에서 호몰로지의 교차형식을 얻는다. Proposition 9.1.1 은 방향 가능한 3차원 닫힌 다양체의 호몰로지를 기본군이 정한다는 것이고, 예 '3차원 닫힌 다양체의 호몰로지'와 같은 계산을 쓴다. Proposition 9.1.2 의 증명의 앞부분은 홀수 차원 닫힌 다양체의 오일러 지표가 0 이라는 (5)의 (i)이며, 방향이 없을 때 이중 덮개로 넘어간다."
  - ref: sadun-differential-forms
    loc: "6. Top cohomology, Poincare duality, and degree, 3절 Poincare duality, Theorem 3.1, pp.54–55, Corollary 3.2, p.55; 4절 Degrees of mappings, Theorem 4.1, p.56"
    checked: original
    note: "매끄러운 다양체의 드람 코호몰로지에서 적은 쌍대성이다. Corollary 3.2 는 콤팩트일 때 쐐기곱의 적분이 짝짓기라는 것으로 (2)에서 실수 계수인 경우와 같은 꼴이고, Theorem 3.1 의 증명은 줄거리만 적는다. Theorem 4.1 은 정칙값의 원상을 부호를 붙여 센 것이 차수라는 것으로 (6)의 (ii)와 같은 꼴이다."
  - ref: benedetti-differential-topology
    loc: "12.5. Degree, pp.218–219"
    checked: original
    note: "매끄러운 사상의 차수를 보르디즘 환으로 정하고 정칙값의 원상을 부호를 붙여 센다. 합성의 차수가 차수의 곱이라는 것과 호모토피 불변성은 (6)의 (i)과 같은 내용이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $n \ge 1$과 $p$는 정수이며 $M$은 $n$차원 닫힌 다양체, 곧 콤팩트인 [[topological-manifold|위상다양체]]이다. $M$이 공집합이거나 연결이 아니어도 된다. $R$-방향과 국소 생성원, 기본류 $[M] \in H_n(M; R)$, 계수 바꾸기 $\kappa$는 [[orientation-of-a-topological-manifold|위상다양체의 방향과 기본류]]의 것이고, $M - \{x\}$를 $M - x$로 쓴다. 평가 $\langle a, \xi \rangle$와 평가 준동형 $h$는 [[singular-cohomology|특이 코호몰로지]]의 것, $\smile$는 [[cup-product|컵곱]], $\frown$는 [[cap-product|캡곱]]이다. $\operatorname{ModHom}$은 [[module-of-homomorphisms|준동형의 가군]], $A_{\mathrm{tor}}$는 [[torsion-submodule|꼬임 부분가군]]이다.

**컵곱 짝짓기.** $M$에 $R$-방향이 주어졌을 때 $a \in H^p(M; R)$, $b \in H^{n-p}(M; R)$에 대하여
$$
Q_p(a, b) = \langle a \smile b, [M] \rangle \in R
$$
로 둔다. $Q_p$는 쌍선형이다.

다음이 성립한다.

1. (푸앵카레 쌍대성) $M$에 $R$-방향이 주어지면, $a$를 $a \frown [M]$으로 보내는
   $$
   H^p(M; R) \to H_{n-p}(M; R)
   $$
   는 모든 $p$에서 동형사상이다. $R = \mathbb{Z}_2$이면 모든 닫힌 다양체에 $\mathbb{Z}_2$-방향이 정확히 하나 있으므로 방향에 관한 가정이 필요 없다.
2. (체 계수) $F$가 [[field|체]]이고 $M$에 $F$-방향이 주어졌다고 하자. $a$를, $b$에서의 값이 $Q_p(a, b)$인 준동형으로 보내는
   $$
   \begin{aligned}
   &H^p(M; F) \\
   &\ \to \operatorname{ModHom}_F(H^{n-p}(M; F), F)
   \end{aligned}
   $$
   와, $b$를, $a$에서의 값이 $Q_p(a, b)$인 준동형으로 보내는
   $$
   \begin{aligned}
   &H^{n-p}(M; F) \\
   &\ \to \operatorname{ModHom}_F(H^p(M; F), F)
   \end{aligned}
   $$
   는 동형사상이다. 특히 $a \ne 0$이면 $Q_p(a, b) \ne 0$인 $b$가 있다. 또 $H^p(M; F)$, $H^{n-p}(M; F)$, $H_p(M; F)$, $H_{n-p}(M; F)$의 차원은 유한하고 모두 같다.
3. (정수 계수) $M$에 방향이 주어졌다고 하고
   $$
   A^p = H^p(M; \mathbb{Z}) / H^p(M; \mathbb{Z})_{\mathrm{tor}}
   $$
   로 쓰자. $Q_p(a, b)$는 $a$와 $b$의 $A^p$와 $A^{n-p}$에서의 류만으로 정해진다. 이렇게 얻은 짝짓기 $A^p \times A^{n-p} \to \mathbb{Z}$가 (2)처럼 주는 두 준동형 $A^p \to \operatorname{ModHom}_{\mathbb{Z}}(A^{n-p}, \mathbb{Z})$와 $A^{n-p} \to \operatorname{ModHom}_{\mathbb{Z}}(A^p, \mathbb{Z})$는 동형사상이다.
   - (i) $a_1, \dots, a_m$이 $A^p$의, $b_1, \dots, b_l$이 $A^{n-p}$의 [[independence-and-basis-of-modules|기저]]이면 $m = l$이고, $m \ge 1$이면 $Q_p(a_i, b_j)$를 성분으로 하는 정수 행렬의 행렬식은 $1$이거나 $-1$이다.
   - (ii) $M$이 연결이고 공집합이 아니면 $a$를 $\langle a, [M] \rangle$으로 보내는 $H^n(M; \mathbb{Z}) \to \mathbb{Z}$는 동형사상이다.
4. (베티 수와 꼬임의 대칭) $M$이 방향 가능하고 $b_p$가 $H_p(M; \mathbb{Z})$의 [[torsion-free-finitely-generated-module-is-free|자유 계수]]이면 모든 $p$에서
   $$
   \begin{aligned}
   &b_p = b_{n-p}, \\
   &H_p(M; \mathbb{Z})_{\mathrm{tor}} \\
   &\quad \cong H_{n-p-1}(M; \mathbb{Z})_{\mathrm{tor}}
   \end{aligned}
   $$
   이다. 특히 $H_{n-1}(M; \mathbb{Z})$는 꼬임 없는 가군이다.
5. (오일러 지표) $\chi(M)$이 [[compact-manifold-is-a-retract-of-a-finite-complex|콤팩트 다양체는 유한 복합체의 수축이다]]의 (5)의 오일러 지표라 하자.
   - (i) $n$이 홀수이면 $\chi(M) = 0$이다. 방향 가능할 필요는 없다.
   - (ii) 어떤 정수 $k \ge 0$에 대하여 $n = 4k + 2$이고 $M$이 방향 가능하면 $\chi(M)$은 짝수이다.
6. (사상의 차수) $M$과 $P$가 공집합이 아닌 연결인 $n$차원 닫힌 다양체이고 각각 방향 $\mu$, $\nu$가 주어졌으며 $f : M \to P$가 연속이라 하자. $H_n(P; \mathbb{Z})$는 $[P]$를 기저로 가지므로
   $$
   f_*[M] = d\,[P]
   $$
   인 정수 $d$가 정확히 하나 있다. 이것을 $f$의 **차수**(degree)라 하고 $\deg f$로 쓴다.
   - (i) 호모토픽한 두 사상의 차수는 같다. 항등함수의 차수는 $1$이고, $g : P \to P'$도 이런 사상이면 $\deg(g \circ f) = \deg g \deg f$이다. 호모토피 동치사상의 차수는 $1$이거나 $-1$이다. $\mu$와 $\nu$ 가운데 하나만 부호를 바꾸면 차수의 부호가 바뀐다.
   - (ii) (국소 차수의 합) $y \in P$이고 $f^{-1}(\{y\})$가 유한집합 $\{x_1, \dots, x_m\}$($m \ge 0$)이라 하자. $x_i$를 품는 열린집합 $U_i$로서 $U_i \cap f^{-1}(\{y\}) = \{x_i\}$인 것을 잡고, $H_n(U_i, U_i - x_i; \mathbb{Z}) \cong H_n(M, M - x_i; \mathbb{Z})$에서 $\mu_{x_i}$에 대응하는 원소를 $\mu^{U_i}_{x_i}$라 하면
     $$
     (f|_{U_i})_*\mu^{U_i}_{x_i} = d_i\,\nu_y
     $$
     인 정수 $d_i$가 정확히 하나 있고, $d_i$는 $U_i$의 선택과 관계없다. 그리고
     $$
     \deg f = d_1 + \cdots + d_m
     $$
     이다. 특히 $f$가 전사가 아니면 $\deg f = 0$이다.
   - (iii) (구면) $M = P = \mathbb{S}^n$이고 $\mu = \nu$이면 $\deg f$는 [[degree-of-a-sphere-map|구면 사이 사상의 사상도]]와 같다. $\mu_x$가 모두 표준 국소 생성원 $\tau_x$이면 (ii)의 $d_i$는 [[local-degree|국소 차수]] $\deg(f, x_i)$이다.
   - (iv) $(\deg f) \cdot 1$이 $R$의 가역원이면 모든 $p$에서 $f^* : H^p(P; R) \to H^p(M; R)$는 단사이고 $f_* : H_p(M; R) \to H_p(P; R)$는 전사이다.
:::

:::english
$R$ is a commutative ring with identity in the sense of [[module|modules]], $n \ge 1$ and $p$ are integers, and $M$ is an $n$-dimensional closed manifold, that is, a compact [[topological-manifold|topological manifold]]. $M$ may be empty or disconnected. $R$-orientations and local generators, the fundamental class $[M] \in H_n(M; R)$ and the change of coefficients $\kappa$ are those of [[orientation-of-a-topological-manifold|orientations and the fundamental class of a topological manifold]], and $M - \{x\}$ is written $M - x$. The evaluation $\langle a, \xi \rangle$ and the evaluation homomorphism $h$ are those of [[singular-cohomology|singular cohomology]], $\smile$ is the [[cup-product|cup product]] and $\frown$ is the [[cap-product|cap product]]. $\operatorname{ModHom}$ is the [[module-of-homomorphisms|module of homomorphisms]] and $A_{\mathrm{tor}}$ is the [[torsion-submodule|torsion submodule]].

**The cup product pairing.** When $M$ is given an $R$-orientation, put
$$
Q_p(a, b) = \langle a \smile b, [M] \rangle \in R
$$
for $a \in H^p(M; R)$ and $b \in H^{n-p}(M; R)$. $Q_p$ is bilinear.

The following hold.

1. (Poincaré duality) If $M$ is given an $R$-orientation, then
   $$
   H^p(M; R) \to H_{n-p}(M; R)
   $$
   sending $a$ to $a \frown [M]$ is an isomorphism for every $p$. If $R = \mathbb{Z}_2$, every closed manifold has exactly one $\mathbb{Z}_2$-orientation, so no assumption on orientations is needed.
2. (Field coefficients) Let $F$ be a [[field|field]] and let $M$ be given an $F$-orientation. The map
   $$
   \begin{aligned}
   &H^p(M; F) \\
   &\ \to \operatorname{ModHom}_F(H^{n-p}(M; F), F)
   \end{aligned}
   $$
   sending $a$ to the homomorphism whose value at $b$ is $Q_p(a, b)$, and the map
   $$
   \begin{aligned}
   &H^{n-p}(M; F) \\
   &\ \to \operatorname{ModHom}_F(H^p(M; F), F)
   \end{aligned}
   $$
   sending $b$ to the homomorphism whose value at $a$ is $Q_p(a, b)$, are isomorphisms. In particular, if $a \ne 0$ then there is $b$ with $Q_p(a, b) \ne 0$. Moreover, the dimensions of $H^p(M; F)$, $H^{n-p}(M; F)$, $H_p(M; F)$ and $H_{n-p}(M; F)$ are finite and all equal.
3. (Integer coefficients) Let $M$ be given an orientation and write
   $$
   A^p = H^p(M; \mathbb{Z}) / H^p(M; \mathbb{Z})_{\mathrm{tor}}.
   $$
   $Q_p(a, b)$ depends only on the classes of $a$ and $b$ in $A^p$ and $A^{n-p}$. The two homomorphisms $A^p \to \operatorname{ModHom}_{\mathbb{Z}}(A^{n-p}, \mathbb{Z})$ and $A^{n-p} \to \operatorname{ModHom}_{\mathbb{Z}}(A^p, \mathbb{Z})$ given, as in (2), by the resulting pairing $A^p \times A^{n-p} \to \mathbb{Z}$ are isomorphisms.
   - (i) If $a_1, \dots, a_m$ is a [[independence-and-basis-of-modules|basis]] of $A^p$ and $b_1, \dots, b_l$ is a basis of $A^{n-p}$, then $m = l$, and if $m \ge 1$ the determinant of the integer matrix with entries $Q_p(a_i, b_j)$ is $1$ or $-1$.
   - (ii) If $M$ is connected and nonempty, the map $H^n(M; \mathbb{Z}) \to \mathbb{Z}$ sending $a$ to $\langle a, [M] \rangle$ is an isomorphism.
4. (Symmetry of Betti numbers and torsion) If $M$ is orientable and $b_p$ is the [[torsion-free-finitely-generated-module-is-free|rank]] of $H_p(M; \mathbb{Z})$, then for every $p$
   $$
   \begin{aligned}
   &b_p = b_{n-p}, \\
   &H_p(M; \mathbb{Z})_{\mathrm{tor}} \\
   &\quad \cong H_{n-p-1}(M; \mathbb{Z})_{\mathrm{tor}}.
   \end{aligned}
   $$
   In particular $H_{n-1}(M; \mathbb{Z})$ is torsion-free.
5. (Euler characteristic) Let $\chi(M)$ be the Euler characteristic of (5) of [[compact-manifold-is-a-retract-of-a-finite-complex|a compact manifold is a retract of a finite complex]].
   - (i) If $n$ is odd then $\chi(M) = 0$. $M$ need not be orientable.
   - (ii) If $n = 4k + 2$ for some integer $k \ge 0$ and $M$ is orientable, then $\chi(M)$ is even.
6. (Degree of a map) Let $M$ and $P$ be nonempty connected $n$-dimensional closed manifolds with given orientations $\mu$ and $\nu$, and let $f : M \to P$ be continuous. Since $H_n(P; \mathbb{Z})$ has basis $[P]$, there is exactly one integer $d$ with
   $$
   f_*[M] = d\,[P].
   $$
   It is called the **degree** of $f$ and written $\deg f$.
   - (i) Homotopic maps have the same degree. The identity has degree $1$, and if $g : P \to P'$ is also such a map then $\deg(g \circ f) = \deg g \deg f$. A homotopy equivalence has degree $1$ or $-1$. Changing the sign of exactly one of $\mu$ and $\nu$ changes the sign of the degree.
   - (ii) (Sum of local degrees) Let $y \in P$ and let $f^{-1}(\{y\})$ be a finite set $\{x_1, \dots, x_m\}$ ($m \ge 0$). Take open sets $U_i$ containing $x_i$ with $U_i \cap f^{-1}(\{y\}) = \{x_i\}$, and let $\mu^{U_i}_{x_i}$ be the element corresponding to $\mu_{x_i}$ under $H_n(U_i, U_i - x_i; \mathbb{Z}) \cong H_n(M, M - x_i; \mathbb{Z})$. Then there is exactly one integer $d_i$ with
     $$
     (f|_{U_i})_*\mu^{U_i}_{x_i} = d_i\,\nu_y,
     $$
     and $d_i$ does not depend on the choice of $U_i$. Moreover,
     $$
     \deg f = d_1 + \cdots + d_m.
     $$
     In particular, $\deg f = 0$ if $f$ is not surjective.
   - (iii) (Spheres) If $M = P = \mathbb{S}^n$ and $\mu = \nu$, then $\deg f$ equals the [[degree-of-a-sphere-map|degree of a map between spheres]]. If every $\mu_x$ is the standard local generator $\tau_x$, then the $d_i$ in (ii) are the [[local-degree|local degrees]] $\deg(f, x_i)$.
   - (iv) If $(\deg f) \cdot 1$ is a unit of $R$, then for every $p$ the map $f^* : H^p(P; R) \to H^p(M; R)$ is injective and $f_* : H_p(M; R) \to H_p(P; R)$ is surjective.
:::

## 직관

닫힌 다양체의 $p$차 코호몰로지와 $(n-p)$차 호몰로지는 기본류를 사이에 두고 같은 것이 됩니다. (1)은 [[duality-for-compact-subsets|콤팩트 부분집합의 쌍대성]]에서 콤팩트 집합을 다양체 전체로 잡은 경우입니다. 다양체 전체는 열린집합이기도 해서 둘레를 보는 체흐 코호몰로지가 보통의 코호몰로지로 돌아오고, 여집합이 비어서 쌍의 호몰로지도 보통의 호몰로지가 됩니다.

(2)와 (3)은 같은 사실을 컵곱으로 옮겨 적은 것입니다. $\langle a \smile b, [M] \rangle = \langle a, b \frown [M] \rangle$이므로, $b$를 바꾸어 가며 $a$와 곱해 보는 일은 모든 호몰로지류에서 $a$의 값을 재는 일과 같습니다. 그래서 체 계수에서는 $0$이 아닌 류마다, 곱한 것의 기본류에서의 값이 $0$이 아닌 짝이 있습니다. 정수 계수에서는 꼬임 원소의 값이 $0$이라 꼬임을 나눈 뒤에 말하고, 그 대신 짝짓기의 행렬식이 $1$이나 $-1$이라는 더 강한 결론을 얻습니다. 그래서 닫힌 다양체라는 것을 알면 호몰로지의 계수만으로 컵곱의 값이 부호를 빼고 정해지는 일도 생깁니다.

차원의 가운데에서는 짝이 자기 자신의 차수에 있습니다. 가운데 차수가 홀수이면 짝짓기는 두 자리를 바꿀 때 부호가 바뀌는 형식이고, 실수 계수에서 그런 비퇴화 형식은 짝수 차원에만 있습니다. (5)의 (ii)가 여기서 나옵니다.

(6)의 차수는 기본류가 기본류의 몇 배로 가는지를 셉니다. 한 점의 역상이 유한하면 그 점들 둘레에서 부호를 붙여 센 것과 같고, 구면에서는 앞에서 정의한 사상도입니다. 차수가 $0$이 아니면 유리수 계수에서 $P$의 모든 호몰로지류가 $M$에서 온다는 것이 (iv)의 한 경우입니다.

## 증명

:::idea
(1)은 콤팩트 부분집합의 쌍대성을 $K = M$에서 읽는다. (2)와 (3)은 짝짓기가 주는 준동형을 평가 준동형과 쌍대성 준동형의 합성으로 쓴다. (4)는 코호몰로지의 보편 계수 정리로, (5)는 차수의 짝을 맞추어 얻는다. (6)의 (ii)는 역상을 따르는 기본류를 점마다의 조각의 합으로 쓴다.
:::

:::hint
$\langle a \smile b, [M] \rangle$을 $a$의 어떤 호몰로지류에서의 값으로 바꾸어 써 보라. $b$가 모든 코호몰로지류를 지날 때 그 호몰로지류는 무엇을 지나는가?
:::

:::hint
(6)의 (ii)에서 역상 $F$는 콤팩트이므로 $[M]$의 $H_n(M, M - F; \mathbb{Z})$에서의 상은 점마다의 제한으로 정해진다. $U_i$마다의 국소 생성원을 모두 더한 원소의 점마다의 제한을 계산해 보라.
:::

:::proof
계수를 적지 않은 (3), (4), (6)의 (ii)의 호몰로지와 코호몰로지는 정수 계수이다.

**(1)** $M$은 $M$의 콤팩트 집합이면서 열린집합이므로 [[cech-cohomology-of-a-compact-subset|콤팩트 부분집합의 체흐 코호몰로지]]의 (1)의 (ii)에 의해 $a$를 $[M, a]$로 보내는 $H^p(M; R) \to \check{H}^p(M; R)$는 동형사상이다. [[duality-for-compact-subsets|콤팩트 부분집합의 쌍대성]]의 (3)에 의해 $D_M : \check{H}^p(M; R) \to H_{n-p}(M, \emptyset; R)$는 동형사상이고, 그 (1)의 (iv)에 의해 $D_M[M, a] = a \frown [M]$이다. 두 동형사상의 합성이 적은 준동형이다. $\mathbb{Z}_2$ 계수의 말은 위상다양체의 방향과 기본류의 (4)이다.

이 동형사상을 $D^p : H^p(M; R) \to H_{n-p}(M; R)$로 쓰자. 캡곱의 (3)에 의해 $a \in H^p(M; R)$, $b \in H^{n-p}(M; R)$에서
$$
\begin{aligned}
Q_p(a, b) &= \langle a, b \frown [M] \rangle \\
&= \langle a, D^{n-p}b \rangle \qquad (*)
\end{aligned}
$$
이다. 또 [[graded-commutativity-of-cup-product|컵곱의 등급 교환성]]의 (2)에 의해
$$
\begin{aligned}
&Q_p(a, b) \\
&\ = (-1)^{p(n-p)} Q_{n-p}(b, a) \quad (**)
\end{aligned}
$$
이다.

**닫힌 다양체와 유한 CW 복합체.** [[compact-manifold-is-a-retract-of-a-finite-complex|콤팩트 다양체는 유한 복합체의 수축이다]]의 (3)의 (ii)에 의해 유한 CW 복합체 $X$와 연속함수 $i : M \to X$, $r : X \to M$으로서 $r \circ i = i_M$인 것이 있다. $i$는 $r$의 제한을 역으로 가지므로 $M$에서 $i(M)$으로의 위상동형사상을 주고, $i \circ r$는 $X$에서 $i(M)$으로의 수축사상이다. 곧 $M$은 유한 CW 복합체의 수축과 위상동형이다. 따라서 [[universal-coefficient-theorem-for-cohomology|코호몰로지의 보편 계수 정리]]의 (3)의 (나)를 가정으로 하는 결론, 곧 그 (4)와 (5)를 $M$에 쓸 수 있다.

**(2)** 보편 계수 정리의 (4)의 (ii)에 의해 $h : H^p(M; F) \to \operatorname{ModHom}_F(H_p(M; F), F)$는 동형사상이고 $\dim_F H^p(M; F) = \dim_F H_p(M; F)$는 유한하다. $D^{n-p} : H^{n-p}(M; F) \to H_p(M; F)$도 (1)에 의해 동형사상이므로, $\phi$를 $\phi \circ D^{n-p}$로 보내는
$$
\begin{aligned}
&\operatorname{ModHom}_F(H_p(M; F), F) \\
&\ \to \operatorname{ModHom}_F(H^{n-p}(M; F), F)
\end{aligned}
$$
는 동형사상이다. $(*)$에 의해 첫째 준동형은 이 둘의 합성이므로 동형사상이다. 둘째 준동형은 $(**)$에 의해, $p$를 $n - p$로 바꾼 첫째 준동형의 $1$배이거나 $-1$배이므로 동형사상이다. $a \ne 0$이면 첫째 준동형에 의한 상이 $0$이 아니므로 $Q_p(a, b) \ne 0$인 $b$가 있다. 차원에 대해서는
$$
\begin{aligned}
&\dim_F H^p(M; F) = \dim_F H_p(M; F), \\
&\dim_F H^{n-p}(M; F) \\
&\quad = \dim_F H_{n-p}(M; F)
\end{aligned}
$$
이고, (1)의 $D^p$에 의해 $\dim_F H^p(M; F) = \dim_F H_{n-p}(M; F)$이므로 넷이 모두 같다.

**(3)** $ma = 0$인 정수 $m \ne 0$이 있으면 $mQ_p(a, b) = 0$이고 $Q_p(a, b)$는 정수이므로 $Q_p(a, b) = 0$이다. $b$가 꼬임 원소일 때도 같다. 따라서 $Q_p$는 $A^p \times A^{n-p}$ 위의 쌍선형사상을 정한다.

보편 계수 정리의 (5)에 의해 $h$는 동형사상
$$
\bar h : A^p \to \operatorname{ModHom}_{\mathbb{Z}}(H_p(M), \mathbb{Z})
$$
를 유도한다. $\mathbb{Z}$로 가는 준동형은 위와 같은 까닭으로 꼬임 원소를 $0$으로 보내므로, 오른쪽은 $\operatorname{ModHom}_{\mathbb{Z}}(H_p(M)/H_p(M)_{\mathrm{tor}}, \mathbb{Z})$와 같은 것으로 볼 수 있다. $D^{n-p}$는 동형사상이므로 꼬임 부분가군의 (3)의 (iii)처럼 동형사상 $\bar D : A^{n-p} \to H_p(M)/H_p(M)_{\mathrm{tor}}$를 유도한다. $(*)$에 의해 $A^p \to \operatorname{ModHom}_{\mathbb{Z}}(A^{n-p}, \mathbb{Z})$는 $\bar h$ 뒤에 $\phi$를 $\phi \circ \bar D$로 보내는 동형사상을 이은 것이므로 동형사상이다. 다른 쪽은 $(**)$에 의해 부호를 빼고 $p$를 $n - p$로 바꾼 것이다.

(i) $b_1, \dots, b_l$이 기저이면 $b_j$에서의 값이 $1$이고 나머지 $b_i$에서의 값이 $0$인 준동형 $b_j^*$들이 $\operatorname{ModHom}_{\mathbb{Z}}(A^{n-p}, \mathbb{Z})$의 기저이다. 위의 동형사상은 $a_i$를 $\sum_j Q_p(a_i, b_j)b_j^*$로 보낸다. 동형인 두 자유 가군의 기저의 길이는 같으므로([[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 (4)) $m = l$이다. $m \ge 1$이면 동형사상의 행렬과 그 역의 행렬은 성분이 정수이고 서로 역행렬이므로, [[integer-matrix-inverse|정수 성분 행렬의 역행렬]]의 (4)에 의해 $(Q_p(a_i, b_j))$의 행렬식은 $1$이거나 $-1$이다.

(ii) $(*)$에서 $p = n$으로 두고 $b = 1 \in H^0(M)$을 넣으면 $Q_n(a, 1) = \langle a, 1 \frown [M] \rangle = \langle a, [M] \rangle$이다. $M$은 연결이므로 위상다양체의 (5)에 의해 경로연결이고, 특이 코호몰로지의 (4)에 의해 $H^0(M) \cong \mathbb{Z}$는 $1$을 기저로 갖는다. 또 (1)에 의해 $H^n(M) \cong H_0(M)$이고 [[singular-homology-and-path-components|경로 성분과 0차 특이 호몰로지]]의 (1)에 의해 이것은 $\mathbb{Z}$와 동형이므로 $A^n = H^n(M)$이다. $H^n(M) \to \operatorname{ModHom}_{\mathbb{Z}}(H^0(M), \mathbb{Z})$가 동형사상이고, $\phi$를 $\phi(1)$로 보내는 $\operatorname{ModHom}_{\mathbb{Z}}(H^0(M), \mathbb{Z}) \to \mathbb{Z}$도 동형사상이므로, 둘의 합성인 $a$를 $\langle a, [M] \rangle$으로 보내는 준동형은 동형사상이다.

**(4)** 방향을 하나 잡는다. 보편 계수 정리의 (5)에 의해 $H^{p+1}(M) \cong \mathbb{Z}^{b_{p+1}} \oplus H_p(M)_{\mathrm{tor}}$이고, (1)에 의해 $H^{p+1}(M) \cong H_{n-p-1}(M)$이다. 두 가군의 꼬임 부분가군을 견주면 $H_p(M)_{\mathrm{tor}} \cong H_{n-p-1}(M)_{\mathrm{tor}}$이고, 꼬임으로 나눈 것의 계수를 견주면 $b_{p+1} = b_{n-p-1}$이다. $p$는 아무 정수이므로 $p + 1$을 $p$로 바꾸면 $b_p = b_{n-p}$이다. $p = n - 1$로 두면 $H_{n-1}(M)_{\mathrm{tor}} \cong H_0(M)_{\mathrm{tor}}$이고, $H_0(M)$은 집합 위의 자유 가군과 동형이라 꼬임이 없다.

**(5)** (i) 오일러 지표는 계수체와 관계없으므로 $\mathbb{Z}_2$ 계수로 계산한다. $c_p = \dim_{\mathbb{Z}_2} H_p(M; \mathbb{Z}_2)$로 쓰면 (2)에 의해 $c_p = c_{n-p}$이다. $n$이 홀수이면 $(-1)^{n-p} = -(-1)^p$이므로
$$
\begin{aligned}
\chi(M) &= \sum_{p=0}^{n} (-1)^{n-p}c_{n-p} \\
&= -\sum_{p=0}^{n} (-1)^pc_p = -\chi(M)
\end{aligned}
$$
이고 $\chi(M) = 0$이다.

(ii) $m = 2k + 1$로 두면 $n = 2m$이고 $m$은 홀수이다. 방향 $\mu$를 잡으면 $\kappa(\mu)$는 $\mathbb{R}$-방향이다. $c_p = \dim_{\mathbb{R}} H_p(M; \mathbb{R})$로 쓰면 (2)에 의해 $c_p = c_{n-p}$이고 $(-1)^{n-p} = (-1)^p$이므로
$$
\chi(M) = 2\sum_{p=0}^{m-1} (-1)^pc_p - c_m
$$
이다. $c_m$이 짝수임을 보이면 된다. $c_m = 0$이면 그렇다. $c_m \ge 1$이라 하고 $a_1, \dots, a_{c_m}$을 $H^m(M; \mathbb{R})$의 기저, $S$를 성분이 $S_{ij} = Q_m(a_i, a_j)$인 실행렬이라 하자. $m^2$은 홀수이므로 $(**)$에 의해 $S^T = -S$이다. $St = 0$인 열벡터 $t$가 있으면 $b = \sum_j t_ja_j$는 모든 $i$에서 $Q_m(a_i, b) = 0$을 만족하고, (2)의 둘째 준동형이 단사이므로 $b = 0$, 곧 $t = 0$이다. 따라서 [[determinant-and-invertibility|행렬식과 가역성]]의 (3)의 (b)에 의해 $\det S \ne 0$이다. $-S$는 $S$의 $c_m$개의 열에 차례로 $-1$을 곱한 것이므로, [[determinant-of-transpose|전치행렬의 행렬식]]의 (1)과, (5)의 (b)를 $c_m$번 쓴 것에 의해
$$
\det S = \det S^T = \det(-S) = (-1)^{c_m} \det S
$$
이다. $\det S \ne 0$이므로 $(-1)^{c_m} = 1$이고 $c_m$은 짝수이다.

**(6)** $H_n(P; \mathbb{Z})$가 $[P]$를 기저로 갖는다는 것은 위상다양체의 방향과 기본류의 (6)의 (i)이므로 $d$가 정확히 하나 있다.

(i) 호모토픽한 두 사상은 호몰로지에 같은 준동형을 유도한다([[homotopy-invariance-of-singular-homology|특이 호몰로지의 호모토피 불변성]]의 (2)). 항등함수와 합성에 대한 말은 $(i_M)_*$가 항등함수이고 $(g \circ f)_* = g_* \circ f_*$라는 것에서 나온다. $f$가 호모토피 동치사상이고 $g : P \to M$이 $g \circ f$와 $f \circ g$를 항등함수와 호모토픽하게 하면 $\deg g \deg f = 1$이고 둘은 정수이므로 $\deg f = \pm 1$이다. $\mu$를 $-\mu$로 바꾸면 기본류가 $-[M]$이 되고, $\nu$를 바꿀 때도 같다.

(ii) $f^{-1}(\{y\})$를 $F$로 쓴다. $U$가 $x_i$를 품는 열린집합이고 $U \cap F = \{x_i\}$이면 $f$는 쌍의 사상 $(U, U - x_i) \to (P, P - y)$를 준다. $\nu_y$는 $H_n(P, P - y)$의 기저이므로 $d_i$가 정확히 하나 있다. 이런 $U$와 $U'$에 대하여 $U'' = U \cap U'$이라 하면, 포함함수가 유도하는 준동형은 $\mu^{U''}_{x_i}$를 $\mu^U_{x_i}$와 $\mu^{U'}_{x_i}$로 보내고 $f$의 제한과 맞바뀌므로 셋이 주는 정수는 같다.

$F$는 $M$의 콤팩트 집합이다. $[M]$의 $H_n(M, M - F)$에서의 상은 위상다양체의 방향과 기본류의 (2)의 (i)에 의해 $F$를 따르는 기본류 $\mu_F$이다. $k_i : (U_i, U_i - x_i) \to (M, M - F)$를 포함함수라 하고
$$
\theta = \sum_{i=1}^{m} (k_i)_*\mu^{U_i}_{x_i} \in H_n(M, M - F)
$$
로 두자. $x_j \in F$에서 $\theta|_{x_j}$를 계산한다. $i = j$인 항의 제한은 $\mu^{U_j}_{x_j}$의 $H_n(M, M - x_j)$에서의 상, 곧 $\mu_{x_j}$이다. $i \ne j$이면 $x_j \notin U_i$이므로 $(U_i, U_i - x_i) \to (M, M - x_j)$는 쌍 $(M - x_j, M - x_j)$를 지나고, $H_n(M - x_j, M - x_j)$는 영가군이므로 그 항의 제한은 $0$이다. 따라서 모든 $j$에서 $\theta|_{x_j} = \mu_{x_j}$이고, 같은 (2)의 유일성에 의해 $\theta = \mu_F$이다.

쌍의 사상 $f : (M, M - F) \to (P, P - y)$는 $\mu_F$를, $f_*[M] = (\deg f)[P]$의 $H_n(P, P - y)$에서의 상, 곧 $(\deg f)\nu_y$로 보낸다. 한편 $f_*\theta = \sum_i (f|_{U_i})_*\mu^{U_i}_{x_i} = (d_1 + \cdots + d_m)\nu_y$이다. $\nu_y$는 기저이므로 $\deg f = d_1 + \cdots + d_m$이다. $m = 0$이면 $F = \emptyset$이고 $\theta = 0$, 오른쪽의 합은 $0$이다. $f$가 전사가 아니면 값이 아닌 $y$를 잡아 이 경우를 쓴다.

(iii) [[singular-homology-of-sphere-maps|사상도와 특이 호몰로지]]의 (2)에 의해 사상도 $d'$은 $H_n(\mathbb{S}^n; \mathbb{Z})$의 모든 원소 $x$에서 $f_*x = d' \cdot x$를 만족한다. $x = [\mathbb{S}^n]$으로 두면 $d' = \deg f$이다. $\mu_x = \tau_x$이면 $d_i$의 정의는 [[local-degree|국소 차수]]의 정의와 같다.

(iv) $\kappa(\mu)$와 $\kappa(\nu)$는 $M$과 $P$의 $R$-방향이다. $\kappa$는 쌍의 사상이 유도하는 준동형과 맞바뀌므로 $\kappa[M]$의 점 $x$에서의 제한은 $\kappa(\mu_x)$이고, 유일성에 의해 $\kappa[M]$은 $\kappa(\mu)$의 기본류이다. $P$에서도 같다. $u = (\deg f) \cdot 1 \in R$로 두면 $f_*\kappa[M] = u\,\kappa[P]$이다. 캡곱의 (4)에 의해 모든 $a \in H^p(P; R)$에서
$$
\begin{aligned}
&f_*\bigl(f^*a \frown \kappa[M]\bigr) \\
&\quad = a \frown f_*\kappa[M] \\
&\quad = u\,(a \frown \kappa[P])
\end{aligned}
$$
이다. $u$가 가역원이면 오른쪽은 (1)에 의해 $a$에 대한 동형사상 $H^p(P; R) \to H_{n-p}(P; R)$이다. 따라서 $f^*a = 0$이면 $a = 0$이고, $H_{n-p}(P; R)$의 모든 원소는 $f_*$의 값이다. $p$는 아무 정수이므로 $f_*$는 모든 차수에서 전사이다.
:::

## 예시와 반례

:::example[원환면의 컵곱]
$n$차원 원환면 $\mathbb{T}^n$은 위상다양체의 (3)과 (7)에 의해 닫힌 다양체이고, 경로연결인 $\mathbb{T}$의 곱이라 연결이다. [[kunneth-examples|곱공간의 호몰로지의 예]]의 (2)에 의해 $H_n(\mathbb{T}^n; \mathbb{Z}) \cong \mathbb{Z}$이므로 위상다양체의 방향과 기본류의 (6)의 (iii)에 의해 방향 가능하다. $b_p$는 이항계수 $C(n, p)$이고 (4)의 $b_p = b_{n-p}$는 이항계수의 대칭이다.

$n = 2$이고 $a$, $b$가 $H^1(\mathbb{T}^2; \mathbb{Z}) \cong \mathbb{Z}^2$의 기저라 하자. $H^2(\mathbb{T}^2; \mathbb{Z}) \cong \mathbb{Z}$에는 꼬임이 없으므로 컵곱의 등급 교환성의 (5)에 의해 $a \smile a = b \smile b = 0$이다. $c = Q_1(a, b)$라 하면 $Q_1$의 행렬은
$$
\begin{pmatrix} 0 & c \\ -c & 0 \end{pmatrix}
$$
이고 그 행렬식은 $c^2$이다. (3)에 의해 $c = \pm 1$이므로 $a \smile b$는 $H^2(\mathbb{T}^2; \mathbb{Z})$의 기저를 이룬다. 곱공간의 사슬을 들여다보지 않고, 방향 가능한 닫힌 다양체라는 것과 호몰로지만으로 얻은 결론이다.
:::

:::example[구면에서 원환면으로 가는 사상]
$n \ge 2$이고 $f : \mathbb{S}^n \to \mathbb{T}^n$이 연속이면 어느 방향을 주어도 $\deg f = 0$이다. $\deg f \ne 0$이면 $(\deg f) \cdot 1$은 $\mathbb{Q}$의 가역원이므로 (6)의 (iv)에 의해 $f_* : H_1(\mathbb{S}^n; \mathbb{Q}) \to H_1(\mathbb{T}^n; \mathbb{Q})$가 전사이다. 왼쪽은 영가군이고 오른쪽의 차원은 $n$이므로 모순이다.

같은 까닭으로, $P$가 방향 가능하고 공집합이 아닌 연결인 $n$차원 닫힌 다양체이고 차수가 $0$이 아닌 사상 $\mathbb{S}^n \to P$가 있으면 $0 < p < n$인 모든 $p$에서 $H_p(P; \mathbb{Q})$는 영가군이다. [[orbit-space-examples|실사영공간]] $\mathbb{R}\mathrm{P}^3$에서 표준 몫사상 $q : \mathbb{S}^3 \to \mathbb{R}\mathrm{P}^3$이 그런 예이다. 역상의 점은 $x$와 $-x$이고 $q$는 두 점의 둘레에서 위상동형사상을 주므로 $d_1$과 $d_2$는 $\pm 1$이다. $q \circ \mathsf{a} = q$인 $\mathsf{a}(x) = -x$의 사상도가 $(-1)^4 = 1$이라 $\mathsf{a}$는 기본류를 보존하고, 따라서 $d_1 = d_2$이며 $\deg q = \pm 2$이다.
:::

:::example[3차원 닫힌 다양체의 호몰로지]
$M$이 공집합이 아닌 연결인 방향 가능한 $3$차원 닫힌 다양체이면 정수 계수 호몰로지는 $H_1(M)$만으로 정해진다. $H_0(M) \cong \mathbb{Z}$, $H_3(M) \cong \mathbb{Z}$이고, (4)에 의해 $H_2(M)$은 꼬임이 없고 계수가 $b_1$이므로 $H_2(M) \cong \mathbb{Z}^{b_1}$이다. $3$차원 [[homology-of-lens-spaces|렌즈공간]]에서 $H_1 \cong \mathbb{Z}_m$이고 $H_2$가 영가군인 것이 그 예이다. 베티 수는 $1, b_1, b_1, 1$이므로 (5)의 (i)이 말하는 대로 $\chi(M) = 0$이다.
:::

:::counterexample[방향이 없으면]
$\mathbb{R}\mathrm{P}^2$는 $2$차원 닫힌 다양체이고 방향 가능하지 않다. [[homology-of-projective-spaces|사영공간의 호몰로지]]의 (3)에 의해 $H_0(\mathbb{R}\mathrm{P}^2; \mathbb{Z}) \cong \mathbb{Z}$, $H_1(\mathbb{R}\mathrm{P}^2; \mathbb{Z}) \cong \mathbb{Z}_2$이고 $H_2(\mathbb{R}\mathrm{P}^2; \mathbb{Z})$는 영가군이다. 그래서 $b_0 = 1$과 $b_2 = 0$이 다르고, $H_{n-1}$에 꼬임이 있으며, $\chi(\mathbb{R}\mathrm{P}^2) = 1$은 홀수이다. (4)와 (5)의 (ii)에서 방향 가능하다는 가정은 뺄 수 없다. $\mathbb{Z}_2$ 계수에서는 세 호몰로지가 모두 $\mathbb{Z}_2$와 동형이라 (1)과 (2)가 그대로 성립한다.
:::

:::counterexample[베티 수의 대칭만으로는]
한 점으로 가는 상수함수로 $\mathbb{S}^1$에 $2$-세포를 붙인 [[finite-cw-complex|유한 CW 복합체]] $X = \mathbb{S}^1 \cup_\varphi \mathbb{B}^2$를 보자. $\varphi(\mathbb{S}^1) = \{e_2\}$이다. $\mathbb{S}^1$에서 항등함수이고 $2$-세포를 $e_2$로 보내는 $r : X \to \mathbb{S}^1$은 수축사상이므로 $H_1(\mathbb{S}^1; \mathbb{Z}_2) \to H_1(X; \mathbb{Z}_2)$는 단사이고, 쌍 $(X, \mathbb{S}^1)$의 긴 완전열에서 $H_p(X; \mathbb{Z}_2)$는 $p = 0, 1, 2$에서 $\mathbb{Z}_2$와 동형이며 다른 $p$에서 영가군이다. 차원은 $2$차원 닫힌 다양체처럼 대칭이다.

그러나 $X$는 어떤 닫힌 다양체와도 [[homotopy-equivalence|호모토피 동치]]가 아니다. $X$와 호모토피 동치인 $k$차원 닫힌 다양체 $N$이 있다고 하자. $N$은 경로연결이고, (2)에 의해 $H_k(N; \mathbb{Z}_2) \cong H_0(N; \mathbb{Z}_2)$는 영가군이 아니며 $p > k$에서 $H_p(N; \mathbb{Z}_2)$는 영가군이므로 $k = 2$이다. $H^1(N; \mathbb{Z}_2)$의 차원은 $1$이므로 (2)에 의해 그 $0$이 아닌 원소의 제곱은 $0$이 아니다. 한편 $H^1(X, \mathbb{S}^1; \mathbb{Z}_2)$는 코호몰로지의 보편 계수 정리의 (2)의 (i)에 의해 영가군이므로 포함함수 $i : \mathbb{S}^1 \to X$의 $i^*$는 $H^1$에서 단사이고, $i^*(x - r^*i^*x) = 0$이므로 모든 $x \in H^1(X; \mathbb{Z}_2)$는 $r^*i^*x$와 같다. 따라서 $x \smile x = r^*(i^*x \smile i^*x)$이고 괄호 안은 영가군 $H^2(\mathbb{S}^1; \mathbb{Z}_2)$의 원소라 $0$이다. 호모토피 동치사상은 컵곱을 지키는 동형사상을 주므로 모순이다.
:::

## 확인 질문

:::check[콤팩트가 아니면]
$\mathbb{R}^n$에서 $H^p$와 $H_{n-p}$는 동형인가?

---

아닙니다. $n \ge 1$이면 $H^0(\mathbb{R}^n; R) \cong R$이지만 $\mathbb{R}^n$은 축약가능하므로 $H_n(\mathbb{R}^n; R)$는 영가군입니다. $R$가 영환이 아니면 둘은 동형이 아닙니다. 콤팩트가 아닌 다양체에는 전체를 따르는 기본류가 $H_n(M; R)$ 안에 없어서 (1)의 준동형을 적을 수도 없습니다.
:::

:::check[오일러 지표가 홀수인 6차원 다양체]
$6$차원 닫힌 다양체의 오일러 지표는 늘 짝수인가?

---

방향 가능하면 그렇습니다. $6 = 4 \cdot 1 + 2$이므로 (5)의 (ii)에 의해 짝수입니다. 방향 가능하지 않으면 홀수일 수 있습니다. $\mathbb{R}\mathrm{P}^6$은 $0 \le p \le 6$인 모든 차수의 $\mathbb{Z}_2$ 계수 호몰로지의 차원이 $1$이므로 오일러 지표가 $1 - 1 + 1 - 1 + 1 - 1 + 1 = 1$입니다.
:::
