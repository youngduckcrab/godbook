---
title: 원환면과 구면의 곱의 코호몰로지 환
title_en: Cohomology Rings of Tori and of Products of Spheres
aliases: [원환면의 코호몰로지 환, 구면의 곱의 코호몰로지 환, 쐐기공간의 호몰로지, cohomology ring of a torus, cohomology ring of a product of spheres]
kind: theorem
field: algebraic-topology
msc: ["55N45", "55M25"]
level: grad
summary: "n차원 원환면의 코호몰로지 환은 1차 류 n개가 생성하는 외대수임을 증명한다. 두 구면의 곱의 환을 부호까지 정하고, 호몰로지 가군이 모두 같지만 곱이 다른 쐐기공간과 비교한다. 1차 코호몰로지가 없는 공간에서 원환면으로 가는 사상은 양의 차수에서 모두 0을 유도하며, 원환면의 자기사상이 가장 높은 차수에서 하는 일은 1차 호몰로지의 정수 행렬의 행렬식임을 보인다."
requires: [module, independence-and-basis-of-modules, exterior-algebra, exterior-powers-of-a-free-module, determinant-over-a-commutative-ring, unit-circle-parametrization, unit-sphere-in-rn, sphere-is-simply-connected, contractible-space, homotopy-equivalence, singular-homology, relative-singular-homology, singular-homology-of-balls-and-spheres, singular-homology-of-sphere-maps, degree-of-circle-map, finite-cw-complex, cellular-homology, wedge-of-spaces, kunneth-theorem-for-spaces, kunneth-examples, singular-cohomology, universal-coefficient-theorem-for-cohomology, cup-product, graded-commutativity-of-cup-product, relative-cup-product, cohomology-ring-of-a-product]
proof: full
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "29 Cup product, continued 의 Example 29.3, Corollary 29.4, p. 85; 30절의 Example 30.3, p. 87"
    checked: original
    note: "(2)의 (i)–(iii)은 출처의 Example 29.3, (2)의 (iv)는 Corollary 29.4 이고 증명도 같다. 출처는 정수 계수에서 적고, 이 항목은 아무 가환환에서 적는다. (3)의 쐐기공간은 같은 쪽에 나온다. 출처는 가장 높은 차수에서 동형을 유도하는 사상이 있다는 것으로 두 공간을 구별하고, 이 항목은 쐐기공간에서 양의 차수의 곱이 모두 0 이라는 것으로 구별한다. Example 30.3 은 법 2 계수에서 2차원 원환면의 1차 류의 곱을 적으며, (1)에서 n = 2, R = ℤ₂ 인 경우와 같다."
  - ref: chen-napkin
    loc: "Application of cohomology 장의 예 Cohomology of torus, tex/homology/cup-product.tex:394–408, ℂP² 와 쐐기공간의 비교 587–616, 두 구면의 곱 963–977, 장 끝의 문제 1029–1043"
    checked: original
    note: "출처는 2차원 원환면의 정수 계수 환을 증명 없이 적는다. (1)에서 n = 2, R = ℤ 인 경우와 같다. 963–977행은 (2)의 (i), (ii)에서 p = 2, q = 4 인 경우이다. 587–616행은 차수마다 같은 코호몰로지를 갖는 ℂP² 와 S² ∨ S⁴ 를 2차 류의 제곱으로 구별하며, 쐐기공간에서 제곱이 0 이라는 것을 쓰는 점이 (3)의 (ii)와 같다. 장 끝의 문제는 두 구면의 쐐기공간이 두 구면의 곱의 변형 수축이 아니라는 것을 환으로 보이는 것이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "8.3 절, Example 8.3.2, pp.175–176; 8.6 절, Example 8.6.1, p.184"
    checked: original
    note: "Example 8.3.2 는 원 둘과 2차원 구면의 쐐기공간을 2차원 원환면과 코호몰로지 환으로 구별하며, (3)의 (ii)에서 p = q = 1 인 경우이다. 원환면의 환의 계산은 다른 책을 가리킨다. Example 8.6.1 은 정수 계수에서 (2)의 (i)과 같다."
  - ref: martelli-geometric-topology
    loc: "6.5.2. The torus, Proposition 6.5.3, p.186"
    checked: original
    note: "2차원 원환면의 방향을 지키는 미분동형사상을 동위를 빼고 세면 행렬식이 1 인 2 × 2 정수 행렬과 일대일로 대응한다는 명제이다. 행렬이 평면에 작용하는 것을 원환면으로 내려 사상을 얻는 것은 (5)의 마지막 문장, 예 '원환면의 행렬 사상'의 첫 행렬과 같은 구성이다. (5)는 미분동형사상에 한정하지 않고 아무 연속함수와 아무 n 에서 가장 높은 차수의 준동형을 구한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $p$, $q$, $k$, $n$은 정수이다. 유도 준동형과 평가 $\langle a, \xi \rangle$는 [[singular-cohomology|특이 코호몰로지]], 컵곱과 교차곱과 환 $H^*(X; R)$는 [[cup-product|컵곱과 코호몰로지 환]]의 것이다. 단위구면 $\mathbb{S}^k$는 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]], 그 표준 생성원 $\zeta_k$는 [[singular-homology-of-sphere-maps|사상도와 특이 호몰로지]]의 것이다. 원 $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 것, $n$차원 원환면 $\mathbb{T}^n$과 $\iota_i : \mathbb{T} \to \mathbb{T}^n$은 [[kunneth-examples|퀴네트 정리의 예]]의 것이다. $\theta$는 $H_1(\mathbb{T}; \mathbb{Z})$의 기저를 이루는 원소 하나이다. 기저는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]], 외대수 $\bigwedge M$은 [[exterior-algebra|외대수]], 쐐기공간 $X \vee Y$와 $k_X$, $k_Y$는 [[wedge-of-spaces|쐐기공간]]의 것이다.

**구면과 원의 류.** $k \ge 1$이면 정수 계수의 평가 $\langle u_k, \zeta_k \rangle = 1$인 $u_k \in H^k(\mathbb{S}^k; \mathbb{Z})$가 정확히 하나 있고, $\langle x, \theta \rangle = 1$인 $x \in H^1(\mathbb{T}; \mathbb{Z})$도 정확히 하나 있다. 하나뿐인 환 준동형 $\mathbb{Z} \to R$가 유도하는 $H^*(X; \mathbb{Z}) \to H^*(X; R)$에서의 이 류들의 상도 같은 글자로 쓴다. $H^0(\mathbb{S}^k; R)$의 기저는 $1$, $H^k(\mathbb{S}^k; R)$의 기저는 $u_k$이고 다른 차수는 영가군이다. $H^0(\mathbb{T}; R)$의 기저는 $1$, $H^1(\mathbb{T}; R)$의 기저는 $x$이고 다른 차수는 영가군이다.

**원환면의 류.** $n \ge 1$이고 $\operatorname{pr}_i : \mathbb{T}^n \to \mathbb{T}$가 $i$번째 사영일 때 $x_i = \operatorname{pr}_i^*x \in H^1(\mathbb{T}^n; R)$로 둔다. $I \subseteq \{1, \dots, n\}$의 원소가 $i_1 < \cdots < i_p$이면 $x_I = x_{i_1} \smile \cdots \smile x_{i_p}$로 두고, $x_\emptyset = 1$이다.

다음이 성립한다.

1. (원환면) $n \ge 1$이라 하자.
   - (i) $p \ge 0$이면 원소가 $p$개인 $I$에 대한 $x_I$ 전체는 $H^p(\mathbb{T}^n; R)$의 기저이다. $p > n$이면 $H^p(\mathbb{T}^n; R)$는 영가군이다.
   - (ii) 모든 $i$, $j$에서 $x_i \smile x_i = 0$이고 $x_i \smile x_j = -x_j \smile x_i$이다. $e_1, \dots, e_n$이 $R^n$의 표준기저이면, $e_i$를 $x_i$로 보내는 $R$-대수의 동형사상 $\bigwedge R^n \to H^*(\mathbb{T}^n; R)$가 정확히 하나 있다.
   - (iii) $J \subseteq \{1, \dots, n\}$에 대하여 $i \in J$이면 $v_i = \theta$, 아니면 $v_i = [1]$로 둔 교차곱 $v_1 \times \cdots \times v_n$을 $\theta_J \in H_{|J|}(\mathbb{T}^n; \mathbb{Z})$라 하자. $|I| = |J|$이면 정수 계수에서 $\langle x_I, \theta_J \rangle$는 $I = J$일 때 $1$, 아니면 $0$이다.
2. (두 구면의 곱) $p, q \ge 1$이고 $s = u_p \times 1$, $t = 1 \times u_q$가 $H^*(\mathbb{S}^p \times \mathbb{S}^q; R)$의 원소라 하자. $p = q$여도 된다.
   - (i) $1$, $s$, $t$, $s \smile t$는 차례로 $0$, $p$, $q$, $p + q$차의 원소이고, 차수마다 모은 것이 그 차수의 기저이다. 다른 차수는 영가군이다. $s \smile t = u_p \times u_q$이다.
   - (ii) $s \smile s = 0$, $t \smile t = 0$이고 $t \smile s = (-1)^{pq}\, s \smile t$이다.
   - (iii) $p = q$이고 $\alpha, \beta \in R$이면
     $$
     \begin{aligned}
     &(\alpha s + \beta t) \smile (\alpha s + \beta t) \\
     &\quad = (1 + (-1)^p)\,\alpha\beta\; s \smile t
     \end{aligned}
     $$
     이다.
   - (iv) 연속함수 $f : \mathbb{S}^{p+q} \to \mathbb{S}^p \times \mathbb{S}^q$가 $H^{p+q}(\,\cdot\,; R)$와 $H_{p+q}(\,\cdot\,; \mathbb{Z})$에 유도하는 준동형은 $0$이다.
3. (쐐기공간과의 비교)
   - (i) $X$와 $Y$가 [[finite-cw-complex|유한 CW 복합체]]이고 $\{x_0\}$, $\{y_0\}$이 그 $0$-세포라 하자. $x_0$과 $y_0$에서 붙인 $X \vee Y$는 유한 CW 복합체이고, $k \ge 1$이면 $(\xi, \eta)$를 $(k_X)_*\xi + (k_Y)_*\eta$로 보내는
     $$
     \begin{aligned}
     &H_k(X; R) \oplus H_k(Y; R) \\
     &\quad \to H_k(X \vee Y; R)
     \end{aligned}
     $$
     는 동형사상이다.
   - (ii) $p, q \ge 1$이고 구면마다 점 하나를 정해 만든 $W = (\mathbb{S}^p \vee \mathbb{S}^q) \vee \mathbb{S}^{p+q}$와 $\mathbb{S}^p \times \mathbb{S}^q$는 모든 $k$에서 $H_k(\,\cdot\,; R)$가 서로 동형이다. 그러나 $H^*(W; R)$에서는 양의 차수의 두 원소의 곱이 모두 $0$이고, $W$와 $\mathbb{S}^p \times \mathbb{S}^q$는 [[homotopy-equivalence|호모토피 동치]]가 아니다.
4. (원환면으로 가는 사상) $X$가 위상공간이고 $H^1(X; \mathbb{Z})$가 영가군이며 $n \ge 1$이라 하자. $f : X \to \mathbb{T}^n$이 연속이면 모든 $p \ge 1$에서 $f^* : H^p(\mathbb{T}^n; R) \to H^p(X; R)$와 $f_* : H_p(X; \mathbb{Z}) \to H_p(\mathbb{T}^n; \mathbb{Z})$는 $0$이다. $m \ge 2$일 때 $X = \mathbb{S}^m$이 그렇다.
5. (원환면의 자기사상) $n \ge 1$이고 $f : \mathbb{T}^n \to \mathbb{T}^n$이 연속이며, $H_1(\mathbb{T}^n; \mathbb{Z})$에서
   $$
   f_*(\iota_j)_*\theta = \sum_{i=1}^{n} m_{ij}\,(\iota_i)_*\theta
   $$
   인 정수 행렬을 $M = (m_{ij})$, 그 [[determinant-over-a-commutative-ring|행렬식]]을 $\det M$이라 하자. 곧 $M$의 $j$번째 열이 $j$번째 생성원의 상의 좌표이다.
   - (i) $H^1(\mathbb{T}^n; R)$에서 $f^*x_i = \sum_{j=1}^{n} m_{ij}\,x_j$이다.
   - (ii) $H^n(\mathbb{T}^n; R)$와 $H_n(\mathbb{T}^n; \mathbb{Z})$에서 $f^*$와 $f_*$는 모두 정수 $\det M$을 곱하는 준동형이다.
   - (iii) $f$가 호모토피 동치사상이면 $\det M$은 $1$이거나 $-1$이다.

   모든 정수 행렬 $M$은 어떤 $f$에서 나온다. $(t_1, \dots, t_n)$을, $i$번째 좌표가 $t_1^{m_{i1}} \cdots t_n^{m_{in}}$인 점으로 보내는 $f$가 그렇다.
:::

:::english
Let $R$ be a commutative ring with identity and $p$, $q$, $k$, $n$ integers. Cohomology, evaluation, cup and cross products, the standard generator $\zeta_k$ of $\mathbb{S}^k$, the $n$-dimensional torus $\mathbb{T}^n$ with $\iota_i : \mathbb{T} \to \mathbb{T}^n$, the exterior algebra and the wedge sum with $k_X$, $k_Y$ are as in their entries. $\theta$ is a generator of $H_1(\mathbb{T}; \mathbb{Z})$.

**Classes of spheres and of the circle.** For $k \ge 1$ there is exactly one $u_k \in H^k(\mathbb{S}^k; \mathbb{Z})$ with $\langle u_k, \zeta_k \rangle = 1$, and exactly one $x \in H^1(\mathbb{T}; \mathbb{Z})$ with $\langle x, \theta \rangle = 1$. Their images with coefficients in $R$, induced by the unique ring homomorphism $\mathbb{Z} \to R$, are denoted by the same letters. $1$ and $u_k$ are bases of $H^0(\mathbb{S}^k; R)$ and $H^k(\mathbb{S}^k; R)$, $1$ and $x$ are bases of $H^0(\mathbb{T}; R)$ and $H^1(\mathbb{T}; R)$, and the other degrees vanish.

**Classes of the torus.** For $n \ge 1$ put $x_i = \operatorname{pr}_i^*x \in H^1(\mathbb{T}^n; R)$, where $\operatorname{pr}_i$ is the $i$-th projection. If $I \subseteq \{1, \dots, n\}$ has the elements $i_1 < \cdots < i_p$, put $x_I = x_{i_1} \smile \cdots \smile x_{i_p}$, and $x_\emptyset = 1$.

The following hold.

1. (Tori) Let $n \ge 1$.
   - (i) For $p \ge 0$ the $x_I$ with $|I| = p$ form a basis of $H^p(\mathbb{T}^n; R)$, which is zero for $p > n$.
   - (ii) $x_i \smile x_i = 0$ and $x_i \smile x_j = -x_j \smile x_i$ for all $i$, $j$. There is exactly one isomorphism of $R$-algebras $\bigwedge R^n \to H^*(\mathbb{T}^n; R)$ sending $e_i$ to $x_i$.
   - (iii) For $J \subseteq \{1, \dots, n\}$ let $\theta_J \in H_{|J|}(\mathbb{T}^n; \mathbb{Z})$ be $v_1 \times \cdots \times v_n$ with $v_i = \theta$ for $i \in J$ and $v_i = [1]$ otherwise. If $|I| = |J|$, then with integer coefficients $\langle x_I, \theta_J \rangle$ is $1$ if $I = J$ and $0$ otherwise.
2. (Products of two spheres) Let $p, q \ge 1$, possibly $p = q$, and let $s = u_p \times 1$, $t = 1 \times u_q$ in $H^*(\mathbb{S}^p \times \mathbb{S}^q; R)$.
   - (i) $1$, $s$, $t$, $s \smile t$ have degrees $0$, $p$, $q$, $p + q$, and those of a given degree form a basis in that degree. The other degrees vanish, and $s \smile t = u_p \times u_q$.
   - (ii) $s \smile s = 0$, $t \smile t = 0$ and $t \smile s = (-1)^{pq}\, s \smile t$.
   - (iii) If $p = q$ and $\alpha, \beta \in R$, then
     $$
     \begin{aligned}
     &(\alpha s + \beta t) \smile (\alpha s + \beta t) \\
     &\quad = (1 + (-1)^p)\,\alpha\beta\; s \smile t.
     \end{aligned}
     $$
   - (iv) Every continuous $f : \mathbb{S}^{p+q} \to \mathbb{S}^p \times \mathbb{S}^q$ induces $0$ on $H^{p+q}(\,\cdot\,; R)$ and on $H_{p+q}(\,\cdot\,; \mathbb{Z})$.
3. (Comparison with wedge sums)
   - (i) Let $X$, $Y$ be finite CW complexes with $0$-cells $\{x_0\}$, $\{y_0\}$. The wedge $X \vee Y$ at $x_0$ and $y_0$ is a finite CW complex, and for $k \ge 1$ the map sending $(\xi, \eta)$ to $(k_X)_*\xi + (k_Y)_*\eta$,
     $$
     \begin{aligned}
     &H_k(X; R) \oplus H_k(Y; R) \\
     &\quad \to H_k(X \vee Y; R),
     \end{aligned}
     $$
     is an isomorphism.
   - (ii) For $p, q \ge 1$ the space $W = (\mathbb{S}^p \vee \mathbb{S}^q) \vee \mathbb{S}^{p+q}$, formed with a chosen point on each sphere, and $\mathbb{S}^p \times \mathbb{S}^q$ have isomorphic $H_k(\,\cdot\,; R)$ for all $k$. However, any two elements of positive degree of $H^*(W; R)$ have product $0$, and $W$ and $\mathbb{S}^p \times \mathbb{S}^q$ are not homotopy equivalent.
4. (Maps into tori) Let $n \ge 1$ and let $X$ be a space with $H^1(X; \mathbb{Z}) = 0$. If $f : X \to \mathbb{T}^n$ is continuous, then for all $p \ge 1$ the homomorphisms $f^* : H^p(\mathbb{T}^n; R) \to H^p(X; R)$ and $f_* : H_p(X; \mathbb{Z}) \to H_p(\mathbb{T}^n; \mathbb{Z})$ are $0$. This applies to $X = \mathbb{S}^m$ with $m \ge 2$.
5. (Self-maps of tori) Let $n \ge 1$, let $f : \mathbb{T}^n \to \mathbb{T}^n$ be continuous and let $M = (m_{ij})$ be the integer matrix with
   $$
   f_*(\iota_j)_*\theta = \sum_{i=1}^{n} m_{ij}\,(\iota_i)_*\theta
   $$
   in $H_1(\mathbb{T}^n; \mathbb{Z})$. Thus the $j$-th column of $M$ gives the coordinates of the image of the $j$-th generator.
   - (i) $f^*x_i = \sum_{j=1}^{n} m_{ij}\,x_j$ in $H^1(\mathbb{T}^n; R)$.
   - (ii) On $H^n(\mathbb{T}^n; R)$ and on $H_n(\mathbb{T}^n; \mathbb{Z})$ both $f^*$ and $f_*$ are multiplication by the integer $\det M$.
   - (iii) If $f$ is a homotopy equivalence, then $\det M$ is $1$ or $-1$.

   Every integer matrix $M$ arises from some $f$, for instance from the map sending $(t_1, \dots, t_n)$ to the point whose $i$-th coordinate is $t_1^{m_{i1}} \cdots t_n^{m_{in}}$.
:::

## 직관

호몰로지 가군만 보면 $\mathbb{S}^p \times \mathbb{S}^q$는 구면 셋을 한 점에서 붙인 공간과 구별되지 않습니다. 차이는 세포가 서로 어떻게 물려 있는지에 있습니다. 곱공간에서는 가장 높은 차수의 류가 낮은 두 류의 곱으로 얻어지고, 쐐기공간에서는 그 류가 홀로 떨어져 있습니다. 컵곱이 이 차이를 잡아냅니다.

원환면에서는 이 현상이 모든 차수에 걸쳐 나타납니다. 축마다 1차 류 $x_i$가 하나씩 있고, 높은 차수의 류는 서로 다른 축의 $x_i$를 곱한 것뿐입니다. 같은 것을 두 번 곱하면 원 $\mathbb{T}$의 $2$차 류가 되어 사라지고, 순서를 바꾸면 부호가 바뀝니다. 이것은 외대수의 계산 규칙과 같습니다.

그래서 (4)와 (5)는 계산이 1차에서 끝납니다. 원환면으로 가는 사상은 $x_1, \dots, x_n$을 어디로 보내는지만 알면 모든 차수에서 정해지기 때문입니다. 1차 류가 없는 공간에서 오는 사상은 높은 차수에서도 할 일이 없습니다. 원환면의 자기사상은 1차에서 정수 행렬이고, $n$개의 $1$차 류를 곱하면 행렬식이 나옵니다. 코호몰로지에서는 $M$의 행이, 호몰로지에서는 열이 나타나는데 행렬식은 전치해도 같으므로 가장 높은 차수의 답은 하나입니다.

## 증명

:::idea
교차곱의 기저 정리를 원에 거듭 쓰면 $1$이나 $x$를 자리마다 하나씩 고른 교차곱이 기저이고, 그것이 바로 $x_I$이다. 나머지는 환 준동형이 생성원에서 정해진다는 것에서 나온다.
:::

:::hint
$\operatorname{pr}_1^*a = a \times 1$이고 $\operatorname{pr}_2^*b = 1 \times b$이다. $x_I$를 교차곱으로 써 보라.
:::

:::hint
$W$를 곱공간 $\mathbb{S}^p \times \mathbb{S}^q \times \mathbb{S}^{p+q}$의 부분집합으로 보고, 밑점을 뺀 것과 밑점의 반대점들을 뺀 것으로 덮는다.
:::

:::hint
$f^*x_i$를 $(\iota_j)_*\theta$에서 평가하고, $f^*(x_1 \smile \cdots \smile x_n)$을 외대수에서 계산한다.
:::

:::proof
$R$ 계수 코사슬은 특이 단체 위의 $R$ 값 함수이므로, $H^p(X; R)$는 $R$를 $\mathbb{Z}$-가군으로 보고 $\mathbb{Z}$ 위에서 정의한 것과 같다. 그래서 $a \in H^p(X; R)$를 $\xi \in H_p(X; \mathbb{Z})$에서 평가한 값 $\langle a, \xi \rangle \in R$가 있다. 환 준동형 $\mathbb{Z} \to R$가 유도하는 $\psi_* : H^*(X; \mathbb{Z}) \to H^*(X; R)$는 [[singular-cohomology|특이 코호몰로지]]의 (2)에 의해 $f^*$와 맞바뀌고, 코사슬의 식에서 컵곱과 $1$을 지킨다.

**구면과 원의 류.** $k \ge 1$이면 $\mathbb{S}^k$는 유한 CW 복합체이고([[finite-cw-complex|유한 CW 복합체]]의 (7)), $H_0(\mathbb{S}^k; \mathbb{Z}) \cong \mathbb{Z}$, $H_k(\mathbb{S}^k; \mathbb{Z})$는 $\zeta_k$를 기저로 하며 나머지는 영가군이다([[singular-homology-of-balls-and-spheres|공과 구면의 특이 호몰로지]], [[singular-homology-of-sphere-maps|사상도와 특이 호몰로지]]의 (1)). 모두 꼬임이 없으므로 [[universal-coefficient-theorem-for-cohomology|코호몰로지의 보편 계수 정리]]의 (4)의 (i)를 유클리드 정역 $\mathbb{Z}$와 가군 $R$에 쓰면 평가 준동형 $H^p(\mathbb{S}^k; R) \to \operatorname{ModHom}_{\mathbb{Z}}(H_p(\mathbb{S}^k; \mathbb{Z}), R)$는 모든 $p$에서 동형사상이다. $p = k$일 때 이것은 $a$를 $\langle a, \zeta_k \rangle \in R$로 보내는 동형사상을 준다. $R = \mathbb{Z}$에서 $u_k$가 하나 정해지고, $\langle \psi_*u_k, \zeta_k \rangle = 1$이므로 그 상은 $H^k(\mathbb{S}^k; R)$의 기저이다. $H^0(\mathbb{S}^k; R)$는 경로연결 공간의 것이므로 $1$을 기저로 한다. $\mathbb{T}$는 $\mathbb{S}^1$과 위상동형이고(단위구면의 (5)) $\theta$는 $H_1(\mathbb{T}; \mathbb{Z})$의 기저이므로 $x$에 대해서도 같다.

**(1).** 먼저, $i \in I$이면 $y_i = x$, 아니면 $y_i = 1$로 둘 때
$$
x_I = y_1 \times \cdots \times y_n
$$
임을 $n$에 대한 귀납으로 보인다. 오른쪽은 왼쪽부터 차례로 곱한 것이다. $n = 1$이면 분명하다. $\mathbb{T}^{n+1} = \mathbb{T}^n \times \mathbb{T}$의 사영 $\operatorname{pr}_1$, $\operatorname{pr}_2$를 쓰면 $i \le n$인 $x_i$는 $\mathbb{T}^n$의 $x_i$를 $\operatorname{pr}_1$로 당긴 것이고 $x_{n+1} = \operatorname{pr}_2^*x$이다. $I' = I - \{n + 1\}$이고 $x'_{I'}$을 $\mathbb{T}^n$의 류라 하자. $\operatorname{pr}_1^*$는 곱을 지키므로, $n + 1 \notin I$이면 $x_I = \operatorname{pr}_1^*x'_{I'} = x'_{I'} \times 1$이고, $n + 1 \in I$이면 $x_I = \operatorname{pr}_1^*x'_{I'} \smile \operatorname{pr}_2^*x = x'_{I'} \times x$이다([[cup-product|컵곱과 코호몰로지 환]]의 (6)의 (ii)). 어느 경우에도 부호는 생기지 않는다.

(i) $n = 1$이면 위에서 보았다. $\mathbb{T}$는 유한 CW 복합체이고 $\mathbb{T}^n$도 그러하며(유한 CW 복합체의 (6)), $H^q(\mathbb{T}; R)$는 모두 기저가 있다. [[cohomology-ring-of-a-product|곱공간의 코호몰로지 환]]의 (4)의 (ii)를 $\mathbb{T}^n \times \mathbb{T}$에 쓰면, $p$차의 기저는 $|I'| = p$인 $x'_{I'} \times 1$과 $|I'| = p - 1$인 $x'_{I'} \times x$ 전체이다. 이것은 $\mathbb{T}^{n+1}$의 $|I| = p$인 $x_I$ 전체이다.

(ii) $x \smile x \in H^2(\mathbb{T}; R)$는 영가군의 원소이므로 $x_i \smile x_i = \operatorname{pr}_i^*(x \smile x) = 0$이다. $x_i \smile x_j = -x_j \smile x_i$는 [[graded-commutativity-of-cup-product|컵곱의 등급 교환성]]의 (2)이다. $r \in R^n$을 $\varphi(r) = \sum_i r_ix_i$로 보내면
$$
\begin{aligned}
&\varphi(r) \smile \varphi(r) \\
&= \sum_i r_i^2\, x_i \smile x_i \\
&\quad + \sum_{i < j} r_ir_j \\
&\qquad (x_i \smile x_j + x_j \smile x_i) \\
&= 0
\end{aligned}
$$
이므로 [[exterior-algebra|외대수]]의 (3)에 의해 $\varphi$를 넓힌 $R$-대수 준동형 $\hat\varphi : \bigwedge R^n \to H^*(\mathbb{T}^n; R)$가 정확히 하나 있다. 그것은 $e_{i_1} \wedge \cdots \wedge e_{i_p}$를 $x_I$로 보낸다. 앞의 원소들은 $\bigwedge^p R^n$의 기저이고([[exterior-powers-of-a-free-module|자유 가군의 외거듭제곱]]의 (1)) 뒤의 원소들은 $H^p(\mathbb{T}^n; R)$의 기저이므로 $\hat\varphi$는 전단사이다.

(iii) $\langle x, \theta \rangle = 1$이고 $\langle 1, [1] \rangle = 1$이다. 컵곱의 등급 교환성의 (6)을 $n - 1$번 쓴다. 마지막 자리의 두 차수가 같으면 평가는 $\langle y_n, v_n \rangle = 1$과 앞 $n - 1$자리의 평가의 곱이고, 다르면 $0$이다. 따라서 모든 자리에서 $i \in I$와 $i \in J$가 함께 성립하거나 함께 성립하지 않을 때만 $1$이고, 나머지 경우에는 $0$이다.

**(2).** $\mathbb{S}^p$는 유한 CW 복합체이고 두 구면의 코호몰로지는 차수마다 기저가 있으므로, 곱공간의 코호몰로지 환의 (4)의 (ii)에 의해 $1 \times 1 = 1$, $u_p \times 1 = s$, $1 \times u_q = t$, $u_p \times u_q$가 차수마다 기저를 준다. 등급 교환성의 (3)의 (ii)에 의해
$$
\begin{aligned}
s \smile t &= (u_p \times 1) \smile (1 \times u_q) \\
&= u_p \times u_q, \\
t \smile s &= (1 \times u_q) \smile (u_p \times 1) \\
&= (-1)^{qp}\, u_p \times u_q
\end{aligned}
$$
이다. $s \smile s = \operatorname{pr}_1^*(u_p \smile u_p)$이고 $u_p \smile u_p \in H^{2p}(\mathbb{S}^p; R)$는 $0$이다. $t$도 같다. (iii)은 전개하여 (ii)를 쓰면 된다. $p = q$일 때 $(-1)^{pq} = (-1)^p$이다.

(iv) $1 \le p < p + q$이므로 $f^*s \in H^p(\mathbb{S}^{p+q}; R)$는 $0$이다. 따라서 $f^*(s \smile t) = f^*s \smile f^*t = 0$이고, $s \smile t$는 $H^{p+q}(\mathbb{S}^p \times \mathbb{S}^q; R)$의 기저이다. 호몰로지에서는 [[kunneth-examples|퀴네트 정리의 예]]의 (3)에 의해 $H_{p+q}(\mathbb{S}^p \times \mathbb{S}^q; \mathbb{Z})$의 기저가 $\zeta_p \times \zeta_q$이고, 정수 계수에서 $\langle s \smile t, \zeta_p \times \zeta_q \rangle = 1$이다. $f_*\zeta_{p+q} = c\,(\zeta_p \times \zeta_q)$라 하면 $c = \langle s \smile t, f_*\zeta_{p+q} \rangle = \langle f^*(s \smile t), \zeta_{p+q} \rangle = 0$이다.

**(3).** (i) $X$의 특성 사상 $\Phi$마다 $k_X \circ \Phi$를, $\{y_0\}$을 뺀 $Y$의 세포의 특성 사상 $\Psi$마다 $k_Y \circ \Psi$를 두자. $X \vee Y$는 하우스도르프 공간 $X \times Y$의 부분공간이므로 하우스도르프 공간이고, $k_X$와 $k_Y$는 단사이며 그 상은 밑점에서만 만난다. 따라서 이 사상들은 열린 공에서 단사이고 $X \vee Y$의 모든 점은 세포 하나에만 들며, 붙임 사상의 상은 차원이 더 낮은 세포들에 든다($\{y_0\}$에 드는 부분은 밑점, 곧 $0$-세포로 간다). 그러므로 이것은 세포 구조이고 밑점 $\{*\}$는 부분 복합체이다.

[[cellular-homology|세포 호몰로지]]의 (3)을 $k_X : (X, \{x_0\}) \to (X \vee Y, \{*\})$와 $k_Y$에 쓰면 사슬 사상
$$
\begin{aligned}
&C^{\mathrm{cell}}(X, \{x_0\}; R) \oplus C^{\mathrm{cell}}(Y, \{y_0\}; R) \\
&\quad \to C^{\mathrm{cell}}(X \vee Y, \{*\}; R)
\end{aligned}
$$
를 얻는다. 세포의 류는 특성 사상이 표준 생성원을 보낸 것이므로 이 사상은 기저를 기저로 보내고, 따라서 동형사상이다. 세포 호몰로지의 (2)와 (3)에 의해 상대 호몰로지에서도 $(k_X)_*$와 $(k_Y)_*$의 합은 동형사상이다. $Z$가 공간이고 $z_0 \in Z$이면 $\tilde{H}_k(Z; R) \to H_k(Z, \{z_0\}; R)$는 모든 $k$에서 동형사상이고([[relative-singular-homology|상대 특이 호몰로지]]의 (5)의 (i)) $k \ge 1$에서 $\tilde{H}_k = H_k$이다([[singular-homology|특이 호몰로지]]). 이 동형은 쌍의 사상과 맞바뀌므로 (i)이 나온다.

(ii) 정한 점을 $x_0 \in \mathbb{S}^p$, $y_0 \in \mathbb{S}^q$, $z_0 \in \mathbb{S}^{p+q}$라 하자. $\mathbb{S}^k$의 어느 점 $c$에 대해서도 $\{c\}$를 $0$-세포로 하는 세포 구조가 있다. $c = e_{k+1}$이면 유한 CW 복합체의 (7)의 (i)이고, 아니면 $v = e_{k+1} - c$로 정한 반사, 곧 $x$를 $x - 2\lVert v \rVert^{-2}\langle x, v \rangle v$로 보내는 위상동형사상 $\mathbb{S}^k \to \mathbb{S}^k$가 $e_{k+1}$을 $c$로 보내므로 그것으로 구조를 옮긴다. (i)을 두 번 쓰면 $k \ge 1$에서 $H_k(W; R) \cong H_k(\mathbb{S}^p; R) \oplus H_k(\mathbb{S}^q; R) \oplus H_k(\mathbb{S}^{p+q}; R)$이다. $W$는 쐐기공간의 (3)의 (i)에 의해 경로연결이므로 $H_0(W; R) \cong R$이다. 한편 $\mathbb{S}^p \times \mathbb{S}^q$의 호몰로지는 [[kunneth-theorem-for-spaces|곱공간의 퀴네트 정리]]로 얻은 퀴네트 정리의 예의 (3)에 의해 정수 계수에서 $0$, $p$, $q$, $p + q$차마다 $\mathbb{Z}$ 하나씩이다. 세포 호몰로지의 (2)와 (5)로 $R$ 계수로 옮긴다. $\mathbb{S}^p \times \mathbb{S}^q$의 세포는 차원이 $0$, $p$, $q$, $p + q$인 것 하나씩이다(유한 CW 복합체의 (6), (7)). 차원이 $k$인 세포의 수를 $c_k$라 하면 정수 계수에서 $H_k \cong \mathbb{Z}^{c_k}$이므로 $\operatorname{Ker} d_k$에는 일차독립인 원소 $c_k$개가 있다. $C^{\mathrm{cell}}_k \cong \mathbb{Z}^{c_k}$에서 원소 $c_k + 1$개는 일차종속이므로, 모든 $y \in C^{\mathrm{cell}}_k$에 대하여 $my \in \operatorname{Ker} d_k$인 정수 $m \ne 0$이 있다. 그러면 $m\,d_ky = 0$이고 $C^{\mathrm{cell}}_{k-1}$은 꼬임이 없으므로 $d_ky = 0$이다. 곧 정수 계수의 세포 경계 사상은 모두 $0$이고, $R$ 계수에서도 그러하며, $H_k(\mathbb{S}^p \times \mathbb{S}^q; R) \cong R^{c_k}$이다. 이것은 $W$의 것과 같다.

$W$를 $(x, y, z) \in \mathbb{S}^p \times \mathbb{S}^q \times \mathbb{S}^{p+q}$ 가운데 $x = x_0$, $y = y_0$, $z = z_0$ 중 적어도 둘이 성립하는 점 전체로 본다. $* = (x_0, y_0, z_0)$이고
$$
\begin{aligned}
U_0 &= \{(x, y, z) \in W : x \ne -x_0, \\
&\qquad y \ne -y_0,\ z \ne -z_0\}, \\
U_1 &= W - \{*\}
\end{aligned}
$$
이라 하자. 둘은 $W$의 열린집합이고 $U_0 \cup U_1 = W$이다. [[sphere-is-simply-connected|구면의 단일연결성]]의 (2)를 점 $-x_0$에 쓰면 $\mathbb{S}^p - \{-x_0\}$에서 $\{x_0\}$으로의 변형 수축이 있고, 그것은 $x_0$을 움직이지 않는다. 세 좌표에 이런 변형 수축을 함께 쓰면 밑점과 같던 좌표는 계속 밑점이므로 $W$ 안에 머문다. 따라서 $U_0$은 $\{*\}$로 변형 수축되고 [[contractible-space|축약가능]]하다. $U_1$은 $x \ne x_0$인 점, $y \ne y_0$인 점, $z \ne z_0$인 점으로 이루어진 서로소인 열린집합 셋의 합집합이고, 셋은 각각 구면에서 한 점을 뺀 것과 위상동형이므로 축약가능하다. 특이 코호몰로지의 (5)와 (7)에 의해 양의 차수에서 $H^*(U_0; R)$와 $H^*(U_1; R)$는 영가군이다. $a$, $b$가 양의 차수이면 $a|_{U_0} = 0$, $b|_{U_1} = 0$이므로 [[relative-cup-product|상대 컵곱]]의 (4)의 (i)에 의해 $a \smile b = 0$이다.

호모토피 동치사상 $f : \mathbb{S}^p \times \mathbb{S}^q \to W$가 있다면 $f^* : H^*(W; \mathbb{Z}) \to H^*(\mathbb{S}^p \times \mathbb{S}^q; \mathbb{Z})$는 차수를 지키는 환의 동형이므로(컵곱과 코호몰로지 환의 (3)) $s = f^*a$, $t = f^*b$인 양의 차수의 $a$, $b$가 있고 $s \smile t = f^*(a \smile b) = 0$이다. 정수 계수에서 $s \smile t$는 기저이므로 모순이다.

**(4).** $f^*x_i \in H^1(X; \mathbb{Z})$는 $0$이다. $\psi_*$는 $f^*$와 맞바뀌므로 $R$ 계수에서도 $f^*x_i = 0$이고, $I \ne \emptyset$이면 $f^*x_I = 0$이다. (1)의 (i)에 의해 $p \ge 1$에서 $f^* = 0$이다. $\xi \in H_p(X; \mathbb{Z})$이면 퀴네트 정리의 예의 (2)의 (i)에 의해 $f_*\xi = \sum_{|J| = p} c_J\theta_J$인 정수 $c_J$가 있고, (1)의 (iii)에 의해 $c_J = \langle x_J, f_*\xi \rangle = \langle f^*x_J, \xi \rangle = 0$이다. $m \ge 2$이면 $H^1(\mathbb{S}^m; \mathbb{Z})$는 영가군이다.

**(5).** 퀴네트 정리의 예의 (2)의 (ii)에 의해 $(\iota_j)_*\theta = \theta_{\{j\}}$이고 이들은 $H_1(\mathbb{T}^n; \mathbb{Z})$의 기저이므로 $M$이 정해진다. (i) 정수 계수에서 $f^*x_i = \sum_j c_jx_j$라 하면
$$
c_j = \langle f^*x_i, \theta_{\{j\}} \rangle = \langle x_i, f_*\theta_{\{j\}} \rangle = m_{ij}
$$
이다. $\psi_*$를 써서 $R$ 계수의 식을 얻는다. (ii) $R^n$의 원소 $r_i = (m_{i1}, \dots, m_{in})$에 대하여 $f^*x_i = \hat\varphi(r_i)$이므로
$$
\begin{aligned}
&f^*(x_1 \smile \cdots \smile x_n) \\
&\quad = \hat\varphi(r_1 \wedge \cdots \wedge r_n) \\
&\quad = \det M \cdot x_1 \smile \cdots \smile x_n
\end{aligned}
$$
이다. 마지막 등식은 $i$번째 행이 $r_i$인 행렬 $M$에 자유 가군의 외거듭제곱의 (4)를 쓴 것이다. $\theta_{\{1, \dots, n\}}$은 $H_n(\mathbb{T}^n; \mathbb{Z})$의 기저이고, 그 상이 $c$배라면 (1)의 (iii)에 의해 $c = \langle x_1 \smile \cdots \smile x_n, f_*\theta_{\{1, \dots, n\}} \rangle = \det M$이다. (iii) $f$가 호모토피 동치사상이면 $f_*$는 $H_n(\mathbb{T}^n; \mathbb{Z}) \cong \mathbb{Z}$의 동형사상이므로 $\det M$은 $\mathbb{Z}$의 가역원이다.

마지막 주장의 $f$는 좌표가 복소수의 곱과 역수로 된 연속함수이다. 그 $i$번째 좌표를 $f_i : \mathbb{T}^n \to \mathbb{T}$라 하면 $f_i \circ \iota_j$는 $t$를 $t^{m_{ij}}$로 보낸다. [[degree-of-circle-map|원 위 사상의 감는 수와 호모토피 분류]]의 (2)에 의해 그 감는 수는 $m_{ij}$이고, 사상도와 특이 호몰로지의 (2)와 (4)에 의해 $(f_i \circ \iota_j)_*\theta = m_{ij}\theta$이다. $x_i = \operatorname{pr}_i^*x$이므로 $f_*\theta_{\{j\}}$의 $i$번째 좌표는 $\langle x_i, f_*(\iota_j)_*\theta \rangle = \langle x, (f_i \circ \iota_j)_*\theta \rangle = m_{ij}$이다.
:::

## 예시와 반례

:::example[3차원 원환면]
$H^*(\mathbb{T}^3; \mathbb{Z})$의 기저는 차수마다 $1$개, $3$개, $3$개, $1$개, 곧 $1$; $x_1, x_2, x_3$; $x_1 \smile x_2$, $x_1 \smile x_3$, $x_2 \smile x_3$; $x_1 \smile x_2 \smile x_3$입니다. $a = x_1 + x_2$, $b = x_2 + x_3$이면 $a \smile b = x_1 \smile x_2 + x_1 \smile x_3 + x_2 \smile x_3$입니다. $x_2 \smile x_2$는 사라졌습니다.
:::

:::example[원환면의 행렬 사상]
$M = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$이면 $f(t_1, t_2) = (t_1^2t_2, t_1t_2)$이고 $\det M = 1$입니다. $M$의 역행렬도 정수 행렬이므로 그것으로 만든 사상이 $f$의 역함수이고 $f$는 위상동형사상입니다. $M = \begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$이면 $f(t_1, t_2) = (t_1^2, t_2)$이고 $H_2$에서 $2$배입니다. 이 $f$는 호모토피 동치사상이 아닙니다.
:::

:::example[대각선의 류의 제곱]
(2)의 (iii)에서 $p = q = 2$, $R = \mathbb{Z}$, $\alpha = \beta = 1$이면 $(s + t) \smile (s + t) = 2\, s \smile t$입니다. $p = q = 1$이면 계수가 $1 + (-1) = 0$이고, 원환면의 1차 류의 제곱은 모두 $0$이라는 (1)의 (ii)와 맞습니다.
:::

:::counterexample[모든 이차원 류가 구면에서 오는 것은 아니다]
$m = 2$인 (4)에 의해 연속함수 $\mathbb{S}^2 \to \mathbb{T}^2$는 $H_2(\,\cdot\,; \mathbb{Z})$에서 $0$을 유도합니다. $H_2(\mathbb{T}^2; \mathbb{Z}) \cong \mathbb{Z}$의 $0$이 아닌 류는 어느 것도 구면의 생성원의 상이 아닙니다. 가정 $H^1(X; \mathbb{Z}) = 0$을 빼면 (4)는 거짓입니다. $X = \mathbb{T}^n$의 항등함수가 그렇습니다.
:::

## 확인 질문

:::check[거꾸로 가는 사상]
$\mathbb{T}^2 \to \mathbb{S}^2$인 연속함수도 모두 $H_2(\,\cdot\,; \mathbb{Z})$에서 $0$을 유도합니까?

---

그렇지 않습니다. $\mathbb{T}^2$의 세포 구조에서 $1$차원 이하의 부분을 한 점으로 보내고 $2$-세포를 $\mathbb{S}^2$에서 한 점을 뺀 것으로 전단사로 보내는 연속함수가 있고, 이것은 $H_2$에서 동형입니다. $\mathbb{S}^2$에는 1차 류가 없어서 $u_2$는 낮은 차수의 곱이 아니므로 (4)의 논법을 쓸 수 없습니다.
:::

:::check[정수 행렬의 전치]
(5)에서 $f^*$가 $H^1$의 기저 $x_1, \dots, x_n$에 대해 갖는 행렬은 $M$입니까, $M$의 전치입니까?

---

$f^*x_i = \sum_j m_{ij}x_j$이므로 $f^*x_i$의 좌표를 $i$번째 열로 놓으면 그 열은 $M$의 $i$번째 행입니다. 따라서 좌표를 열로 놓는 규약에서 행렬은 $M$의 전치입니다. 가장 높은 차수에서는 두 행렬식이 같아 차이가 보이지 않습니다.
:::
