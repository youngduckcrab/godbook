---
title: 곱공간의 코호몰로지 환
title_en: Cohomology Ring of a Product Space
aliases: [코호몰로지의 퀴네트 정리, 상대 교차곱, 등급 텐서곱 환, Künneth theorem for cohomology, relative cross product, cohomology ring of a product]
kind: theorem
field: algebraic-topology
msc: ["55N45", "55U25"]
level: grad
summary: "한 공간이 유한 CW 복합체이거나 그 수축이고 다른 공간의 코호몰로지가 차수마다 평탄하면, 교차곱이 두 코호몰로지의 텐서곱에서 곱공간의 코호몰로지로 가는 동형을 줌을 증명한다. 코호몰로지 환은 차수에 따른 부호를 붙인 텐서곱 환이 되고, 두 기저의 교차곱이 기저가 된다. 상대 코호몰로지류의 교차곱과 그 평가, 연결 준동형과의 관계도 함께 정한다."
requires: [module, euclidean-domain, field, integers-modulo-n, module-homomorphism, direct-sum-of-modules, independence-and-basis-of-modules, exact-sequence-of-modules, five-lemma, tensor-product-of-modules, tensor-product-of-module-homomorphisms, tensor-product-and-direct-sums, tensor-product-of-free-modules, flat-module, flat-modules-over-special-rings, torsion-submodule, tensor-algebra, product-topology, contractible-space, homotopy-equivalence, deformation-retraction, retraction, unit-sphere-in-rn, singular-homology-of-balls-and-spheres, singular-homology-of-sphere-maps, finite-cw-complex, homology-of-projective-spaces, kunneth-examples, tensor-product-of-chain-complexes, shuffle-and-alexander-whitney-maps, eilenberg-zilber-theorem, kunneth-theorem-for-spaces, singular-cohomology, exact-sequences-in-singular-cohomology, universal-coefficient-theorem-for-cohomology, cup-product, graded-commutativity-of-cup-product, relative-cup-product]
proof: full
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "29 Cup product, continued 의 Example 29.3, p. 85, 31 A plethora of products 의 Theorem 31.3, pp. 91–92"
    checked: original
    note: "출처의 정리는 주 아이디얼 정역 계수에서 한 공간의 호몰로지가 차수마다 유한생성 자유 가군이라고 가정하고, 호몰로지의 퀴네트 정리를 쌍대로 바꾸어 증명한다. 이 항목은 가정과 증명이 다르다. 계수는 아무 가환환이고, 한 공간은 유한 CW 복합체이거나 그 수축이며, 다른 공간의 코호몰로지가 평탄하다고 가정하고 세포를 따라 귀납한다. (1)의 (iv)는 출처의 Lemma 31.2 를 상대류로 넓힌 것이고, 출처의 코사슬 교차곱에는 부호가 붙어 있어 그 등식에도 부호가 있다. 91–92쪽의 무한 이산공간의 예는 반례 '무한 이산공간의 제곱'과 같은 대상이다. 85쪽의 두 구면의 곱의 예는 예 '구면과의 곱'에서 Y 가 구면인 경우와 겹친다. 92쪽은 상대 교차곱이 있다고 적고 만드는 일을 숙제로 둔다."
  - ref: chen-napkin
    loc: "Application of cohomology 장, Cross product 절과 Künneth formula 절, tex/homology/cup-product.tex:636–981"
    checked: original
    note: "출처의 정리는 CW 복합체 X, Y 에서 H^k(Y;R) 가 차수마다 유한생성 자유 가군이라고 가정하고, 증명 없이 적는다. 이 항목은 X 를 유한 CW 복합체나 그 수축으로 좁히는 대신 Y 를 아무 공간으로 두고 평탄만 가정해 증명한다. 출처는 등급환의 텐서곱의 곱셈을 부호 없이 정의하는데, (3)의 곱셈에는 부호 (−1)^{qp'} 이 있다. 출처는 세포 코사슬의 교차곱을 두 세포의 곱에서의 값이 두 값의 곱인 것으로 정한다. (1)의 (iv)를 세포의 류에 쓰면 같은 값이 나온다. 963–981행은 2차원 구면과 4차원 구면의 곱의 환을 정리로 구하며, 예 '구면과의 곱'에서 Y 가 구면인 경우와 겹친다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "8.5 절, Theorem 8.5.10, p.183; 8.6 절, Definition 8.6.1, Theorem 8.6.5, Example 8.6.1, Example 8.6.2, p.184"
    checked: original
    note: "Theorem 8.5.10 은 한 공간의 호몰로지가 차수마다 유한생성일 때의 정수 계수 코호몰로지 퀴네트 완전열이고, Theorem 8.6.5 는 그때 교차곱이 환의 단사 준동형이며 체 계수에서는 동형이라는 것이다. 증명은 적지 않는다. Definition 8.6.1 의 곱셈의 부호는 (3)의 것과 같다. Example 8.6.1 은 두 구면의 곱, Example 8.6.2 는 사영평면의 제곱의 법 2 코호몰로지로 예 '구면과의 곱', '실사영평면의 제곱과 법 2 계수'와 같은 대상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $p$, $q$, $p'$, $q'$, $n$은 정수이며 $X$, $X'$, $Y$, $Y'$은 위상공간이다. 코호몰로지의 계수는 따로 적지 않으면 $R$이고 $\otimes$는 $\otimes_R$이다. $H^p(X, A; R)$, 류 $[f]$, 유도 준동형, 평가 $\langle a, \xi \rangle$는 [[singular-cohomology|특이 코호몰로지]]의 것이고, 세 쌍의 연결 준동형 $\delta^p$는 [[exact-sequences-in-singular-cohomology|코호몰로지의 완전열과 절제]]의 것이다. 컵곱, 코사슬의 교차곱 $f \times g$, 코호몰로지 환 $H^*(X; R)$, 사영 $\operatorname{pr}_1$, $\operatorname{pr}_2$는 [[cup-product|컵곱과 코호몰로지 환]]의 것, 쌍에서의 컵곱은 [[relative-cup-product|상대 컵곱]]의 것이다. 호몰로지 교차곱 $\xi \times \eta$는 [[kunneth-theorem-for-spaces|곱공간의 퀴네트 정리]]의 것이다. 평탄하다는 말은 [[flat-module|평탄 가군]]의 것, 기저는 길이가 유한한 것으로 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것, $R$-대수와 열의 직합 $\bigoplus_{n \ge 0}$은 [[tensor-algebra|텐서 대수]]의 것이다. 유한 CW 복합체와 그 부분 복합체는 [[finite-cw-complex|유한 CW 복합체]]의 것, 수축은 [[retraction|수축]]의 것이다.

**상대 교차곱.** $A \subseteq X$이고 $a \in H^p(X, A; R)$, $b \in H^q(Y; R)$일 때, $\operatorname{pr}_1$을 쌍의 사상 $(X \times Y, A \times Y) \to (X, A)$로 보고
$$
\begin{aligned}
&a \times b = \operatorname{pr}_1^*a \smile \operatorname{pr}_2^*b \\
&\quad \in H^{p+q}(X \times Y, A \times Y; R)
\end{aligned}
$$
를 $a$와 $b$의 **상대 교차곱**(relative cross product)이라 한다. 오른쪽은 $A \times Y$와 $\emptyset$에 대한 상대 컵곱이다. $A = \emptyset$이면 이것은 교차곱이다.

**교차곱이 주는 준동형.** $0 \le p \le n$에서 $a \otimes b$를 $a \times b$로 보내는 준동형을 더한 것을
$$
\begin{aligned}
&\Lambda^n : \bigoplus_{p=0}^{n} H^p(X, A; R) \\
&\qquad\qquad \otimes H^{n-p}(Y; R) \\
&\quad \to H^n(X \times Y, A \times Y; R)
\end{aligned}
$$
로 쓴다. $n < 0$이면 양쪽은 영가군이다.

다음이 성립한다.

1. (상대 교차곱) $A \subseteq X$이고 $a \in H^p(X, A; R)$, $b \in H^q(Y; R)$라 하자.
   - (i) $a \times b$는 $a$와 $b$ 각각에 대하여 $R$-선형이다. $f \in Z^p(X, A; R)$, $g \in Z^q(Y; R)$이면 $f \times g$는 $A \times Y$의 단체에서 $0$인 코사이클이고 $[f] \times [g] = [f \times g]$이다.
   - (ii) (자연성) $\varphi : (X', A') \to (X, A)$가 쌍의 사상이고 $\psi : Y' \to Y$가 연속이면
     $$
     \begin{aligned}
     &(\varphi \times \psi)^*(a \times b) \\
     &\quad = \varphi^*a \times \psi^*b
     \end{aligned}
     $$
     이다.
   - (iii) (연결 준동형) $A \subseteq B \subseteq X$이고 $e \in H^p(B, A; R)$이면 $H^{p+q+1}(X \times Y, B \times Y; R)$에서 부호 없이
     $$
     \delta^{p+q}(e \times b) = \delta^pe \times b
     $$
     이다. 왼쪽은 $A \times Y \subseteq B \times Y \subseteq X \times Y$의 연결 준동형이다.
   - (iv) (평가) $k, l \ge 0$이 $k + l = p + q$인 정수이고 $\xi \in H_k(X, A; R)$, $\eta \in H_l(Y; R)$라 하자. $k = p$이면
     $$
     \langle a \times b, \xi \times \eta \rangle = \langle a, \xi \rangle \langle b, \eta \rangle
     $$
     이고, $k \ne p$이면 왼쪽은 $0$이다.
2. (교차곱 동형) 모든 $q$에서 $H^q(Y; R)$가 평탄하다고 하자. 유한생성일 필요는 없고, $R$가 [[field|체]]이면 늘 성립하는 가정이다. 또 다음 둘 가운데 하나가 성립한다고 하자.
   - (가) $X$는 유한 CW 복합체이고 $A$는 그 부분 복합체이다.
   - (나) $A = \emptyset$이고 $X$는 어떤 유한 CW 복합체의 수축이다.

   그러면 모든 $n$에서 $\Lambda^n$은 동형사상이다.
3. (환) (2)의 가정에서 $A = \emptyset$이고 $X \ne \emptyset$, $Y \ne \emptyset$이라 하자. $R$-가군
   $$
   \begin{aligned}
   &\bigoplus_{n \ge 0}\ \bigoplus_{p=0}^{n} H^p(X; R) \\
   &\qquad \otimes H^{n-p}(Y; R)
   \end{aligned}
   $$
   위에, 모든 $a \in H^p(X; R)$, $b \in H^q(Y; R)$, $a' \in H^{p'}(X; R)$, $b' \in H^{q'}(Y; R)$에서
   $$
   \begin{aligned}
   &(a \otimes b)(a' \otimes b') \\
   &\quad = (-1)^{qp'}(a \smile a') \otimes (b \smile b')
   \end{aligned}
   $$
   인 쌍선형 곱셈이 정확히 하나 있다. 이 곱셈으로 위의 가군은 단위원이 $1 \otimes 1$인 $R$-대수이고, $\Lambda^n$들은 $H^*(X \times Y; R)$로의 $R$-대수의 동형사상을 이룬다.
4. (기저) (2)의 가정을 그대로 둔다.
   - (i) 모든 $p$에서 $H^p(X, A; R)$에 기저 $a_{p,1}, \dots, a_{p,m_p}$가 있다고 하자($m_p \ge 0$). 그러면 $H^n(X \times Y, A \times Y; R)$의 모든 원소는 $b_{p,i} \in H^{n-p}(Y; R)$로
     $$
     \sum_{p=0}^{n} \sum_{i=1}^{m_p} a_{p,i} \times b_{p,i}
     $$
     의 꼴로 정확히 한 가지로 쓰인다.
   - (ii) 더하여 모든 $q$에서 $H^q(Y; R)$에 기저 $b_{q,1}, \dots, b_{q,l_q}$가 있으면, $0 \le p \le n$인 모든 $a_{p,i} \times b_{n-p,j}$를 늘어놓은 것은 $H^n(X \times Y, A \times Y; R)$의 기저이다. 그 길이는 $\sum_{p=0}^{n} m_pl_{n-p}$이다.
   - (iii) $X$와 $Y$가 모두 유한 CW 복합체의 수축이면 $X \times Y$도 그렇다. 따라서 $H^*(X; R)$와 $H^*(Y; R)$가 차수마다 기저를 가지면 $X \times Y$에도, 그것과 또 다른 공간의 곱에도 (2)–(4)를 거듭 쓸 수 있다.
5. (자리를 바꾼 꼴) $Y$가 유한 CW 복합체의 수축이고 모든 $p$에서 $H^p(X; R)$가 평탄하면, $X$가 아무 공간이어도 $A = \emptyset$일 때의 모든 $\Lambda^n$은 동형사상이다.
:::

:::english
Let $R$ be a commutative ring with identity, $p$, $q$, $p'$, $q'$, $n$ integers and $X$, $X'$, $Y$, $Y'$ topological spaces. Cohomology has coefficients in $R$ unless stated otherwise, and $\otimes$ means $\otimes_R$. $H^p(X, A; R)$, classes $[f]$, induced homomorphisms and the evaluation $\langle a, \xi \rangle$ are those of singular cohomology, and the connecting homomorphism $\delta^p$ of a triple is that of the exact sequences in singular cohomology. The cup product, the cross product $f \times g$ of cochains, the cohomology ring $H^*(X; R)$ and the projections $\operatorname{pr}_1$, $\operatorname{pr}_2$ are those of the cup product, and the cup product for pairs is the relative cup product. The homology cross product $\xi \times \eta$ is that of the Künneth theorem for product spaces. Flatness is that of flat modules, bases have finite length, and $R$-algebras and the direct sum $\bigoplus_{n \ge 0}$ of a sequence are those of the tensor algebra. Finite CW complexes, subcomplexes and retracts are as in their entries.

**Relative cross product.** For $A \subseteq X$, $a \in H^p(X, A; R)$ and $b \in H^q(Y; R)$, regard $\operatorname{pr}_1$ as a map of pairs $(X \times Y, A \times Y) \to (X, A)$ and call
$$
\begin{aligned}
&a \times b = \operatorname{pr}_1^*a \smile \operatorname{pr}_2^*b \\
&\quad \in H^{p+q}(X \times Y, A \times Y; R)
\end{aligned}
$$
the **relative cross product** of $a$ and $b$. The right-hand side is the relative cup product for $A \times Y$ and $\emptyset$. If $A = \emptyset$, this is the cross product.

**The homomorphism given by the cross product.** The sum over $0 \le p \le n$ of the homomorphisms sending $a \otimes b$ to $a \times b$ is written
$$
\begin{aligned}
&\Lambda^n : \bigoplus_{p=0}^{n} H^p(X, A; R) \\
&\qquad\qquad \otimes H^{n-p}(Y; R) \\
&\quad \to H^n(X \times Y, A \times Y; R).
\end{aligned}
$$
For $n < 0$ both sides are zero.

The following hold.

1. (Relative cross product) Let $A \subseteq X$, $a \in H^p(X, A; R)$ and $b \in H^q(Y; R)$.
   - (i) $a \times b$ is $R$-linear in each of $a$ and $b$. If $f \in Z^p(X, A; R)$ and $g \in Z^q(Y; R)$, then $f \times g$ is a cocycle that is $0$ on the simplices of $A \times Y$, and $[f] \times [g] = [f \times g]$.
   - (ii) (Naturality) If $\varphi : (X', A') \to (X, A)$ is a map of pairs and $\psi : Y' \to Y$ is continuous, then
     $$
     \begin{aligned}
     &(\varphi \times \psi)^*(a \times b) \\
     &\quad = \varphi^*a \times \psi^*b.
     \end{aligned}
     $$
   - (iii) (Connecting homomorphism) If $A \subseteq B \subseteq X$ and $e \in H^p(B, A; R)$, then in $H^{p+q+1}(X \times Y, B \times Y; R)$, without any sign,
     $$
     \delta^{p+q}(e \times b) = \delta^pe \times b.
     $$
     The left-hand side is the connecting homomorphism of $A \times Y \subseteq B \times Y \subseteq X \times Y$.
   - (iv) (Evaluation) Let $k, l \ge 0$ be integers with $k + l = p + q$, and let $\xi \in H_k(X, A; R)$, $\eta \in H_l(Y; R)$. If $k = p$, then
     $$
     \langle a \times b, \xi \times \eta \rangle = \langle a, \xi \rangle \langle b, \eta \rangle,
     $$
     and if $k \ne p$, the left-hand side is $0$.
2. (Cross product isomorphism) Suppose $H^q(Y; R)$ is flat for all $q$. It need not be finitely generated, and the assumption always holds if $R$ is a field. Suppose also that one of the following holds.
   - (a) $X$ is a finite CW complex and $A$ is a subcomplex.
   - (b) $A = \emptyset$ and $X$ is a retract of some finite CW complex.

   Then $\Lambda^n$ is an isomorphism for all $n$.
3. (Ring) Under the assumptions of (2) let $A = \emptyset$, $X \ne \emptyset$ and $Y \ne \emptyset$. On the $R$-module
   $$
   \begin{aligned}
   &\bigoplus_{n \ge 0}\ \bigoplus_{p=0}^{n} H^p(X; R) \\
   &\qquad \otimes H^{n-p}(Y; R)
   \end{aligned}
   $$
   there is exactly one bilinear multiplication such that for all $a \in H^p(X; R)$, $b \in H^q(Y; R)$, $a' \in H^{p'}(X; R)$, $b' \in H^{q'}(Y; R)$
   $$
   \begin{aligned}
   &(a \otimes b)(a' \otimes b') \\
   &\quad = (-1)^{qp'}(a \smile a') \otimes (b \smile b').
   \end{aligned}
   $$
   With it the module above is an $R$-algebra with identity $1 \otimes 1$, and the $\Lambda^n$ form an isomorphism of $R$-algebras onto $H^*(X \times Y; R)$.
4. (Bases) Keep the assumptions of (2).
   - (i) Suppose $H^p(X, A; R)$ has a basis $a_{p,1}, \dots, a_{p,m_p}$ for every $p$ ($m_p \ge 0$). Then every element of $H^n(X \times Y, A \times Y; R)$ is written in exactly one way in the form
     $$
     \sum_{p=0}^{n} \sum_{i=1}^{m_p} a_{p,i} \times b_{p,i}
     $$
     with $b_{p,i} \in H^{n-p}(Y; R)$.
   - (ii) If moreover $H^q(Y; R)$ has a basis $b_{q,1}, \dots, b_{q,l_q}$ for every $q$, then all $a_{p,i} \times b_{n-p,j}$ with $0 \le p \le n$, listed, form a basis of $H^n(X \times Y, A \times Y; R)$. Its length is $\sum_{p=0}^{n} m_pl_{n-p}$.
   - (iii) If $X$ and $Y$ are both retracts of finite CW complexes, so is $X \times Y$. Hence if $H^*(X; R)$ and $H^*(Y; R)$ have bases in every degree, (2)–(4) can be applied again to $X \times Y$ and to its product with a further space.
5. (Exchanging the roles) If $Y$ is a retract of a finite CW complex and $H^p(X; R)$ is flat for all $p$, then all $\Lambda^n$ with $A = \emptyset$ are isomorphisms, for an arbitrary space $X$.
:::

## 직관

곱공간 $X \times Y$의 류를 만드는 쉬운 방법은 $X$에서 잰 값과 $Y$에서 잰 값을 곱하는 것입니다. 이 항목은 그렇게 만든 류들의 합이 전부인지, 또 같은 류가 두 가지로 만들어지지는 않는지를 묻습니다.

증명은 $X$를 세포로 쪼갭니다. $X$가 한 점이면 $X \times Y$는 $Y$이므로 할 일이 없습니다. 공 $\mathbb{B}^k$를 구면 $\mathbb{S}^{k-1}$에 대해 본 쌍은 점에서 연결 준동형을 $k$번 거쳐 얻어지고, 세포를 붙일 때마다 긴 완전열이 하나 생깁니다. 이 완전열에 $H^q(Y; R)$를 텐서곱한 것과 $Y$를 곱한 공간의 완전열을 나란히 놓고 비교합니다. 텐서곱한 뒤에도 완전해야 하므로 $H^q(Y; R)$가 평탄하다는 가정이 여기서 쓰입니다. 두 줄이 연결 준동형에서도 맞물리는 것은 (1)의 (iii)에 부호가 없기 때문입니다. 단체의 앞 면을 $X$ 쪽에서 재므로 $Y$ 쪽의 코사이클은 코경계 계산에 끼어들지 않습니다.

유한해야 하는 것은 $X$ 쪽입니다. 세포가 유한 개이면 귀납이 끝나고, 수축은 그 결론의 한 조각을 떼어 냅니다. $Y$는 아무 공간이어도 되고 그 코호몰로지가 유한생성이 아니어도 됩니다. 두 쪽이 모두 무한하면 유한 합으로 쓸 수 없는 류가 생길 수 있습니다. 반례 '무한 이산공간의 제곱'이 그렇습니다.

환의 곱에는 부호가 붙습니다. $(a \otimes b)(a' \otimes b')$에서 $a \smile a'$을 만들려면 $b$와 $a'$의 자리를 바꾸어야 하기 때문입니다. 그래서 두 환이 저마다 등급 교환법칙을 만족하면 곱공간의 환도 그렇습니다. 부호를 빼면 이 성질이 깨질 수 있습니다.

[[kunneth-theorem-for-spaces|곱공간의 퀴네트 정리]]와 견주어 봅시다. 호몰로지에서는 유한성을 묻지 않는 대신 계수가 유클리드 정역이고, 꼬임이 있으면 $\operatorname{Tor}$가 남습니다. 여기서는 평탄하다는 가정으로 그런 항이 나오는 경우를 미리 뺐습니다.

## 증명

:::idea
"$\Lambda^n$이 모든 $n$에서 동형사상이다"라는 성질을 쌍 $(X, A)$의 성질로 보고, 점, 공, 세포를 붙인 쌍, 유한 CW 복합체의 차례로 옮긴다. 세 쌍에서 둘이 이 성질을 가지면 나머지도 가진다.
:::

:::hint
$f$를 $X$의 코사슬 $\tilde f$로 넓히고 $g$가 코사이클이면 $\tilde f \times g$의 코경계는 무엇인가?
:::

:::hint
$\mathbb{S}^{k-1}$의 아래쪽 반을 $P$라 하면, $P$와 $\mathbb{B}^k$는 축약가능하고 $\mathbb{S}^{k-1} - P$는 세포 하나이다.
:::

:::hint
$X$가 $K$의 수축이면 $(r \times i_Y) \circ (i \times i_Y)$는 항등함수이다. $\Lambda^n$의 자연성을 $i$와 $r$에 쓴다.
:::

:::proof
계수 $R$를 적지 않는다.

**(1).** (i) $\operatorname{pr}_1^\sharp f$는 $A \times Y$의 단체에서 $0$이다. [[relative-cup-product|상대 컵곱]]의 (1)에서 두 부분집합 가운데 하나가 공집합인 경우이므로 상대 컵곱이 정해지고, $[f] \times [g] = [\operatorname{pr}_1^\sharp f \smile \operatorname{pr}_2^\sharp g] = [f \times g]$이다. 선형인 것은 상대 컵곱이 쌍선형이고 유도 준동형이 선형이기 때문이다. (ii) 상대 컵곱의 (2)와 $\operatorname{pr}_1 \circ (\varphi \times \psi) = \varphi \circ \operatorname{pr}_1$, $\operatorname{pr}_2 \circ (\varphi \times \psi) = \psi \circ \operatorname{pr}_2$에서 나온다.

(iii) $e = [f]$, $b = [g]$라 하고, $\tilde f \in C^p(X, A)$를 $B$의 단체에서 $f$와 같은 코사슬이라 하자. $\tilde f \times g$는 $B \times Y$의 단체에서 $f \times g$와 같고 $A \times Y$의 단체에서 $0$이다. $d^qg = 0$이므로 라이프니츠 규칙(컵곱과 코호몰로지 환의 (1))에 의해 $d^{p+q}(\tilde f \times g) = (d^p\tilde f) \times g$이다. 코호몰로지의 완전열과 절제의 (1)에 의해 왼쪽의 류는 $\delta^{p+q}(e \times b)$이고 오른쪽의 류는 $\delta^pe \times b$이다.

(iv) $a = [f]$, $b = [g]$이고 $\xi = [c]$, $\eta = [w]$라 하자. $c \in C_k(X)$는 상대 순환이고 $w \in Z_l(Y)$이다. 곱공간의 퀴네트 정리의 (1)에 의해 $\xi \times \eta = [\operatorname{EZ}(c \otimes w)]$이다. $\operatorname{EZ}$와 $\operatorname{AW}$는 [[shuffle-and-alexander-whitney-maps|섞기 사상과 알렉산더–휘트니 사상]]의 것이다. $f \boxtimes g$를 [[graded-commutativity-of-cup-product|컵곱의 등급 교환성]]의 것, 곧 $x \in C_p(X)$, $y \in C_q(Y)$일 때 $x \otimes y$에서의 값이 $f(x)g(y)$이고 나머지 성분에서 $0$인 준동형이라 하자. 컵곱과 코호몰로지 환의 (6)의 (i)에 의해 $f \times g = (f \boxtimes g) \circ \operatorname{AW}$이다. [[eilenberg-zilber-theorem|에일렌베르크–질버 정리]]의 (2)에서 $\Phi = \operatorname{AW} {} \circ \operatorname{EZ}$로 둔 $L$에 의해
$$
\begin{aligned}
&\operatorname{AW}(\operatorname{EZ}(c \otimes w)) \\
&= c \otimes w - \partial L(c \otimes w) - L(\partial c \otimes w)
\end{aligned}
$$
이다. $f$와 $g$가 코사이클이므로 $(f \boxtimes g) \circ \partial = 0$이다([[tensor-product-of-chain-complexes|사슬 복합체의 텐서곱]]의 경계 사상은 $x \otimes y$를 $\partial x \otimes y \pm x \otimes \partial y$로 보낸다). 또 $\partial c \in C_{k-1}(A)$이고 $L$은 자연스러우므로 $L(\partial c \otimes w)$는 $C(A) \otimes C(Y)$의 원소의 상이며, $f$가 $C_p(A)$에서 $0$이므로 거기서 $f \boxtimes g$의 값은 $0$이다. 따라서 구하는 값은 $(f \boxtimes g)(c \otimes w)$이고, 이것은 $k = p$이면 $f(c)g(w)$, 아니면 $0$이다.

**(2).** 체는 주 아이디얼 정역이고 체 위의 가군은 모두 꼬임 없는 가군이므로([[torsion-submodule|꼬임 부분가군]]의 (6)의 (iv)) 평탄하다([[flat-modules-over-special-rings|국소환과 주 아이디얼 정역 위의 평탄 가군]]의 (4)). $Y$를 고정하고, 쌍 $(X, A)$에서 모든 $n$의 $\Lambda^n$이 동형사상이면 $(X, A)$를 *좋은 쌍*이라 하자. 여기서 $X$와 $A$는 아무 공간의 쌍이다. $\Lambda^n$의 정의역을
$$
\begin{aligned}
&L^n(X, A) \\
&\quad = \bigoplus_{p} H^p(X, A) \otimes H^{n-p}(Y)
\end{aligned}
$$
로 쓴다. $p$는 모든 정수에 걸치지만 $0 \le p \le n$이 아니면 영가군이므로 유한 직합이다. 다음 넷을 쓴다.

(가) 쌍의 사상 $\varphi : (X, A) \to (X', A')$과 $\varphi \times i_Y : (X \times Y, A \times Y) \to (X' \times Y, A' \times Y)$가 모든 차수의 코호몰로지에 동형사상을 유도하면, 한쪽이 좋은 쌍인 것과 다른 쪽이 좋은 쌍인 것은 같다. (1)의 (ii)에 의해 $\Lambda^n$들이 두 동형사상과 맞바뀌기 때문이다.

(나) $A \subseteq B \subseteq X$이고 $(B, A)$, $(X, A)$, $(X, B)$ 가운데 둘이 좋은 쌍이면 나머지도 좋은 쌍이다. 세 쌍의 긴 완전열에 평탄한 $H^q(Y)$를 텐서곱한 열은 완전하고(평탄 가군의 (1)의 (ii)), 차수의 합이 맞는 것끼리 유한 직합을 만들면 완전열
$$
\begin{aligned}
\cdots &\to L^{n-1}(B, A) \to L^n(X, B) \\
&\to L^n(X, A) \to L^n(B, A) \\
&\to L^{n+1}(X, B) \to \cdots
\end{aligned}
$$
를 얻는다. 연결 자리의 준동형은 성분마다 $\delta^p \otimes i$이다($i$는 $H^q(Y)$의 항등함수). $\Lambda^n$들은 이 열에서 $A \times Y \subseteq B \times Y \subseteq X \times Y$의 긴 완전열로 가는 세로 준동형이고, 네모꼴은 (1)의 (ii)와 (iii)에 의해 가환이다. [[five-lemma|다섯 보조정리]]의 (3)을 쓴다.

(다) $X$가 서로소인 열린집합 $X_1, \dots, X_m$의 합집합이고 $A_i \subseteq X_i$, $A = A_1 \cup \dots \cup A_m$이며 모든 $(X_i, A_i)$가 좋은 쌍이면 $(X, A)$도 좋은 쌍이다. $X \times Y$는 서로소인 열린집합 $X_i \times Y$의 합집합이므로 특이 코호몰로지의 (7)에 의해 양쪽이 성분으로 나뉘고([[tensor-product-and-direct-sums|텐서곱과 직합]]의 (2)), (1)의 (ii)에 의해 $\Lambda^n$은 성분마다의 $\Lambda^n$이다.

(라) $(X, X)$는 양쪽이 모두 영가군이므로 좋은 쌍이다. $X$가 [[contractible-space|축약가능]]하면 $(X, \emptyset)$은 좋은 쌍이다. 먼저 $X$가 한 점 공간이면 $H^0(X)$는 $1$을 기저로 하고 다른 차수는 영가군이므로 $L^n(X, \emptyset)$의 원소는 $b \in H^n(Y)$로 $1 \otimes b$의 꼴로 정확히 한 가지로 쓰인다([[tensor-product-of-free-modules|자유 가군의 텐서곱]]의 (1)). $1 \times b = \operatorname{pr}_2^*b$이고 $\operatorname{pr}_2 : X \times Y \to Y$는 위상동형사상이므로 $\Lambda^n$은 동형사상이다. 일반의 경우에는 한 점 공간으로 가는 함수 $\varphi$가 [[homotopy-equivalence|호모토피 동치사상]]이고 $\varphi \times i_Y$도 그러하므로(호모토피 역사상과 호모토피에 $i_Y$를 곱한다) (가)를 쓴다.

*세포로 옮기기.* $k \ge 0$이고 $(\mathbb{B}^k, \mathbb{S}^{k-1})$이 좋은 쌍이라 하자. $A \subseteq B$가 어떤 유한 CW 복합체의 부분 복합체이고 $B - A$에 드는 세포 $\mathsf{e}_1, \dots, \mathsf{e}_m$의 차원이 모두 $k$이면 $(B, A)$도 좋은 쌍임을 보인다. $\Phi_i$를 특성 사상이라 하자. 세포들은 $B$의 열린집합이다([[finite-cw-complex|유한 CW 복합체]]의 (3)). $m = 0$이면 $B = A$이므로 (라)이다. $m \ge 1$이라 하자. $k = 0$이면 $A$도 열려 있으므로 (다)와 (라)에서 나온다. $k \ge 1$이라 하고 $D_0$을 중심 $\Phi_i(0)$들의 집합, $V = B - D_0$, $U = \mathbb{B}^k - \{0\}$이라 하자. $V$는 열린집합이고 $A$로 변형 수축되며(같은 항목의 (5)), $U$는 $\mathbb{S}^{k-1}$로 변형 수축된다([[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (2)). 포함함수들
$$
\begin{aligned}
&(B, A) \to (B, V) \\
&\quad \leftarrow (B - A, V - A), \\
&(\mathbb{B}^k, \mathbb{S}^{k-1}) \to (\mathbb{B}^k, U) \\
&\quad \leftarrow (\mathring{\mathbb{B}}^k, \mathring{\mathbb{B}}^k - \{0\})
\end{aligned}
$$
과 여기에 $i_Y$를 곱한 것들은 모두 코호몰로지에 동형사상을 유도한다. 첫 화살표에서는 $V$에서 $A$로의 변형 수축에 $Y$를 곱한 것이 $V \times Y$에서 $A \times Y$로의 변형 수축이므로 $H^q(V) \to H^q(A)$와 $H^q(V \times Y) \to H^q(A \times Y)$가 동형사상이고, 두 쌍의 긴 완전열에 다섯 보조정리의 (3)을 쓴다. 둘째 화살표에서는 $A$와 $A \times Y$가 닫혀 있고 $V$와 $V \times Y$가 열려 있으므로 절제(코호몰로지의 완전열과 절제의 (4)의 (i))를 쓴다. 둘째 줄도 같다. 그러므로 (가)에 의해 $(\mathring{\mathbb{B}}^k, \mathring{\mathbb{B}}^k - \{0\})$이, 위상동형사상 $\Phi_i : \mathring{\mathbb{B}}^k \to \mathsf{e}_i$로 옮겨 $(\mathsf{e}_i, \mathsf{e}_i - \{\Phi_i(0)\})$이, (다)에 의해 $(B - A, V - A)$가, 다시 (가)에 의해 $(B, V)$와 $(B, A)$가 좋은 쌍이다.

*공.* $(\mathbb{B}^k, \mathbb{S}^{k-1})$이 좋은 쌍임을 $k$에 대한 귀납으로 보인다. $k = 0$이면 (라)이다. $k \ge 1$이라 하고 $P = \{x \in \mathbb{S}^{k-1} : x_k \le 0\}$으로 두자. $P$는 앞의 $k - 1$개의 좌표를 남기는 함수로 $\mathbb{B}^{k-1}$과 위상동형이므로 $P$와 $\mathbb{B}^k$는 축약가능하다(단위구면의 (6). $k = 1$이면 $P$는 한 점이다). (라)와 $\emptyset \subseteq P \subseteq \mathbb{B}^k$에 대한 (나)에 의해 $(\mathbb{B}^k, P)$는 좋은 쌍이다. $k \ge 2$이면 유한 CW 복합체의 (7)의 (ii)의 세포 구조에서, $k = 1$이면 $\mathbb{S}^0$의 두 점을 세포로 하는 구조에서 $P$는 부분 복합체이고 $\mathbb{S}^{k-1} - P$는 $(k-1)$-세포 하나이다. 귀납 가정과 *세포로 옮기기*에 의해 $(\mathbb{S}^{k-1}, P)$는 좋은 쌍이다. $P \subseteq \mathbb{S}^{k-1} \subseteq \mathbb{B}^k$에 (나)를 쓴다.

*(2)의 (가).* $W_k = X_k \cup A$로 두고 $(W_k, A)$가 좋은 쌍임을 $k \ge -1$에 대한 귀납으로 보인다. $W_{-1} = A$이므로 $k = -1$이면 (라)이다. $k \ge 0$이면 $(W_k, W_{k-1})$은 *세포로 옮기기*에 의해, $(W_{k-1}, A)$는 귀납 가정에 의해 좋은 쌍이므로 $A \subseteq W_{k-1} \subseteq W_k$에 (나)를 쓴다. $k$가 충분히 크면 $W_k = X$이다.

*(2)의 (나).* $X$가 유한 CW 복합체 $K$의 수축이고 $i : X \to K$가 포함함수, $r : K \to X$가 수축사상이라 하자. $K$의 것을 $\Lambda^n_K$로, $i^*$와 $r^*$가 성분마다 주는 준동형을 $i^* : L^n(K, \emptyset) \to L^n(X, \emptyset)$과 $r^* : L^n(X, \emptyset) \to L^n(K, \emptyset)$로 쓰면 (1)의 (ii)에 의해
$$
\begin{aligned}
&\Lambda^n \circ i^* = (i \times i_Y)^* \circ \Lambda^n_K, \\
&\Lambda^n_K \circ r^* = (r \times i_Y)^* \circ \Lambda^n
\end{aligned}
$$
이고, $r \circ i$가 항등함수이므로 $i^* \circ r^*$와 $(i \times i_Y)^* \circ (r \times i_Y)^*$는 항등함수이다. $\Lambda^n(t) = 0$이면 $\Lambda^n_K(r^*t) = 0$이므로 $r^*t = 0$이고 $t = i^*r^*t = 0$이다. $c \in H^n(X \times Y)$이면 $(r \times i_Y)^*c = \Lambda^n_K(t)$인 $t$가 있고 $\Lambda^n(i^*t) = (i \times i_Y)^*(r \times i_Y)^*c = c$이다.

**(3).** $\Lambda^n$들이 이루는 준동형을 $\Lambda$라 하자. $n$마다 동형사상이므로 $\Lambda$는 전단사이다. 곱셈을 $st = \Lambda^{-1}(\Lambda(s) \smile \Lambda(t))$로 정하면 $R$-대수의 구조가 옮겨지고 $\Lambda$는 $R$-대수의 동형사상이 된다. 컵곱의 등급 교환성의 (3)의 (ii)에 의해
$$
\begin{aligned}
&\Lambda(a \otimes b) \smile \Lambda(a' \otimes b') \\
&\quad = (-1)^{qp'}(a \smile a') \times (b \smile b')
\end{aligned}
$$
이므로 이 곱셈은 진술의 식을 만족한다. $1 \times 1 = 1$이므로 단위원은 $1 \otimes 1$이다. 위의 가군의 모든 원소는 순수 텐서의 유한 합이므로, 진술의 식을 만족하는 쌍선형 곱셈은 하나뿐이다.

**(4).** (i) (2)에 의해 $H^n(X \times Y, A \times Y)$의 원소는 $t_p \in H^p(X, A) \otimes H^{n-p}(Y)$들로 $\sum_p \Lambda^n(t_p)$의 꼴로 정확히 한 가지로 쓰이고, $t_p$는 $\sum_i a_{p,i} \otimes b_{p,i}$의 꼴로 정확히 한 가지로 쓰인다(자유 가군의 텐서곱의 (1)). (ii) 같은 항목의 (2)에 의해 $a_{p,i} \otimes b_{n-p,j}$들은 $H^p(X, A) \otimes H^{n-p}(Y)$의 기저이다.

(iii) $X$가 $K$의, $Y$가 $K'$의 수축이고 수축사상이 $r$, $r'$이면 $r \times r' : K \times K' \to X \times Y$는 연속이고 $X \times Y$의 점을 그대로 두므로 수축사상이다. $K \times K'$은 유한 CW 복합체이다(유한 CW 복합체의 (6)). 기저가 있는 가군은 평탄하므로(평탄 가군의 (3)) (ii)에 의해 $H^n(X \times Y)$들도 평탄하고 차수마다 기저를 갖는다.

**(5).** $Y$와 $X$의 자리를 바꾸어 (2)를 쓰면, $b \otimes a$를 $b \times a$로 보내는
$$
\begin{aligned}
&\bigoplus_{p=0}^{n} H^{n-p}(Y) \otimes H^p(X) \\
&\quad \to H^n(Y \times X)
\end{aligned}
$$
는 동형사상이다. 여기에 위상동형사상 $\operatorname{sw} : X \times Y \to Y \times X$가 유도하는 $\operatorname{sw}^*$를 이으면, 컵곱의 등급 교환성의 (3)의 (i)에 의해 $b \otimes a$는 $(-1)^{p(n-p)}a \times b$로 간다. 성분마다 텐서곱의 자리를 바꾸고 부호 $(-1)^{p(n-p)}$을 곱하는 것은 동형사상이므로 $\Lambda^n$도 동형사상이다.
:::

## 예시와 반례

:::example[구면과의 곱]
$D$가 [[euclidean-domain|유클리드 정역]]이고 $k \ge 1$이라 합시다. $H_p(\mathbb{S}^k; D)$는 $p = 0, k$에서 $D$와 동형이고 나머지 차수에서 영가군이므로, [[universal-coefficient-theorem-for-cohomology|코호몰로지의 보편 계수 정리]]의 (4)의 (i)에 의해 $H^0(\mathbb{S}^k; D)$는 $1$을, $H^k(\mathbb{S}^k; D)$는 어떤 $\theta$를 기저로 하고 나머지는 영가군입니다. $H^q(Y; D)$가 모두 꼬임 없는 가군이면 평탄하므로([[flat-modules-over-special-rings|국소환과 주 아이디얼 정역 위의 평탄 가군]]의 (4)), (4)의 (i)에 의해 $H^n(\mathbb{S}^k \times Y; D)$의 원소는 $b \in H^n(Y; D)$와 $b' \in H^{n-k}(Y; D)$로
$$
1 \times b + \theta \times b'
$$
의 꼴로 정확히 한 가지로 쓰입니다. $H^{2k}(\mathbb{S}^k; D)$가 영가군이어서 $\theta \smile \theta = 0$이므로, $c \in H^m(Y; D)$, $c' \in H^{m-k}(Y; D)$와의 곱은
$$
\begin{aligned}
&(1 \times b + \theta \times b') \\
&\quad \smile (1 \times c + \theta \times c') \\
&= 1 \times (b \smile c) + \theta \times \bigl(b' \smile c \\
&\qquad + (-1)^{nk}\, b \smile c'\bigr)
\end{aligned}
$$
입니다. $Y$가 무한 이산공간이어도 됩니다. 그때 $H^0(Y; D)$는 $Y$에서 $D$로 가는 함수 전체이고 유한생성이 아니지만 꼬임 없는 가군입니다.
:::

:::example[실사영평면의 제곱과 법 2 계수]
$H^p(\mathbb{R}\mathrm{P}^2; \mathbb{Z}_2)$는 $p = 0, 1, 2$에서 $\mathbb{Z}_2$와 동형입니다(코호몰로지의 보편 계수 정리의 (4)의 (ii)와 [[homology-of-projective-spaces|실사영공간과 복소사영공간의 호몰로지]]의 (3)). [[graded-commutativity-of-cup-product|컵곱의 등급 교환성]]의 (5)의 (iii)에 의해 $H^1$의 $0$이 아닌 원소 $u$는 $u^2 = u \smile u \ne 0$을 만족합니다. 따라서 $1, u, u^2$이 차수마다 기저입니다. $\mathbb{R}\mathrm{P}^2 \times \mathbb{R}\mathrm{P}^2$에서 $x = u \times 1$, $y = 1 \times u$로 두면 (4)의 (ii)와 (3)에 의해 단항식 $x^iy^j$($0 \le i, j \le 2$)이 기저이고 $x^3 = y^3 = 0$입니다. 차수 $0, 1, 2, 3, 4$의 차원은 $1, 2, 3, 2, 1$입니다.

$x$와 $y$는 교환되고 계수는 법 $2$이므로
$$
\begin{aligned}
&(x + y)^2 = x^2 + y^2, \\
&(x + y)^3 = x^2y + xy^2, \\
&(x + y)^4 = 0
\end{aligned}
$$
입니다. 마지막 식은 $x^2y^2$의 계수 $6$이 짝수이기 때문입니다.
:::

:::counterexample[무한 이산공간의 제곱]
$X$의 유한성을 빼면 (2)는 거짓입니다. $F$가 체이고 $T$가 이산위상을 준 무한집합이라 합시다. $H^0(T; F)$는 $T$에서 $F$로 가는 함수 전체이고 $T \times T$도 이산공간이므로, $\Lambda^0$의 값은 유한 합
$$
s(x, y) = \sum_{i=1}^{m} f_i(x)g_i(y)
$$
의 꼴인 함수들입니다. $T$의 서로 다른 점 $x_0, \dots, x_m$을 잡으면 행렬 $(s(x_i, x_j))$는 $(m+1) \times m$ 행렬과 $m \times (m+1)$ 행렬의 곱이므로 가역이 아닙니다. 그런데 $x = y$일 때 $1$이고 아니면 $0$인 함수는 이 행렬이 단위행렬입니다. 그러므로 이 함수는 어떤 $m$에서도 위의 꼴이 아니고 $\Lambda^0$은 전사가 아닙니다. 모든 $F$-가군은 평탄하므로 깨진 것은 $X = T$에 관한 가정뿐입니다.
:::

:::counterexample[실사영평면의 제곱과 정수 계수]
$Y$의 코호몰로지가 평탄하지 않으면 $X$가 유한 CW 복합체여도 (2)의 결론이 거짓일 수 있습니다. $X = Y = \mathbb{R}\mathrm{P}^2$, $R = \mathbb{Z}$라 합시다. 코호몰로지의 보편 계수 정리의 (5)에 의해 $H^0 \cong \mathbb{Z}$, $H^2 \cong \mathbb{Z}_2$이고 나머지 $H^q(\mathbb{R}\mathrm{P}^2; \mathbb{Z})$는 영가군입니다. 곧 홀수 차수는 모두 영가군입니다. $p + q = 3$이면 $p$와 $q$ 가운데 하나는 홀수이므로 $\Lambda^3$의 정의역은 영가군입니다.

한편 [[kunneth-examples|곱공간의 호몰로지의 예]]의 (4)의 (iii)에 의해 $H_2(X \times Y; \mathbb{Z}) \cong \mathbb{Z}_2$이고 $H_3(X \times Y; \mathbb{Z}) \cong \mathbb{Z}_2$입니다. $X \times Y$는 유한 CW 복합체이므로 다시 보편 계수 정리의 (5)에 의해 $H^3(X \times Y; \mathbb{Z}) \cong \mathbb{Z}_2$입니다. $\Lambda^3$은 전사가 아닙니다.
:::

## 확인 질문

:::check[곱의 부호]
(3)의 환에서 $a \in H^1(X; R)$, $b \in H^1(Y; R)$일 때 $(1 \otimes b)(a \otimes 1)$과 $(a \otimes 1)(1 \otimes b)$는 어떻게 다릅니까?

---

앞의 것은 $q = 1$, $p' = 1$이므로 $-a \otimes b$이고, 뒤의 것은 $q = p' = 0$이므로 $a \otimes b$입니다. 두 곱은 부호만 다릅니다.
:::

:::check[복소사영공간의 곱]
$H^4(\mathbb{C}\mathrm{P}^1 \times \mathbb{C}\mathrm{P}^2; \mathbb{Z})$의 기저의 길이는 얼마입니까?

---

$2$입니다. 코호몰로지의 보편 계수 정리의 (2)의 (v)에 의해 $H^*(\mathbb{C}\mathrm{P}^1; \mathbb{Z})$는 차수 $0, 2$에, $H^*(\mathbb{C}\mathrm{P}^2; \mathbb{Z})$는 차수 $0, 2, 4$에 길이 $1$인 기저를 갖고 나머지는 영가군입니다. 더해서 $4$가 되는 짝은 $(0, 4)$와 $(2, 2)$이므로 (4)의 (ii)에 의해 길이는 $2$입니다.
:::

:::check[구간을 곱해 차수를 하나 올리기]
모든 $H^q(Y; R)$가 평탄하다고 합시다. $(X, A) = (\mathbb{B}^1, \mathbb{S}^0)$일 때 (4)의 (i)은 무엇을 말합니까?

---

코호몰로지의 보편 계수 정리의 (2)의 (i)에 의해 $H^1(\mathbb{B}^1, \mathbb{S}^0; R)$는 [[singular-homology-of-sphere-maps|표준 생성원]] $\omega_1$에서의 값이 $1$인 원소 $a$를 기저로 갖고 나머지 차수는 영가군입니다. 따라서 $b$를 $a \times b$로 보내는 $H^q(Y; R) \to H^{q+1}(\mathbb{B}^1 \times Y, \mathbb{S}^0 \times Y; R)$는 모든 $q$에서 동형사상입니다.
:::
