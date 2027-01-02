---
title: 곱공간의 퀴네트 정리
title_en: Künneth Theorem for Product Spaces
aliases: [위상공간의 퀴네트 정리, 호몰로지 교차곱, 특이 호몰로지의 교차곱, 쌍의 퀴네트 정리, Künneth theorem for singular homology, topological Künneth theorem, homology cross product]
kind: theorem
field: algebraic-topology
msc: ["55N10", "55U25"]
level: grad
summary: "두 호몰로지류의 교차곱을 섞기 사상으로 정하고, 자연성, 결합, 자리 바꿈의 부호, 연결 준동형과의 관계를 증명한다. 유클리드 정역 계수에서 곱공간의 호몰로지가 교차곱과 한 차수 낮은 Tor₁ 로 이루어진 짧은 완전열에 들어감을 공간의 쌍까지 포함하여 보이고, 체 계수에서는 교차곱이 동형을 주어 차원이 곱해짐을 얻는다."
requires: [module, field, euclidean-domain, integers-modulo-n, generated-submodule, direct-sum-of-modules, torsion-submodule, exact-sequence-of-modules, split-exact-sequence, tensor-product-of-modules, tensor-product-with-a-quotient-ring, tensor-product-of-free-modules, flat-modules-over-special-rings, first-tor-module, tor-of-cyclic-modules, dimension-over-a-field, polynomial-ring, evaluation-homomorphism, maps-into-a-product, homeomorphism, homotopy-of-maps, circle-with-a-disk-attached, chain-map-and-induced-map, singular-simplex-and-chain-complex, singular-homology, homotopy-invariance-of-singular-homology, first-singular-homology-and-fundamental-group, relative-singular-homology, singular-homology-of-balls-and-spheres, tensor-product-of-chain-complexes, algebraic-kunneth-theorem, shuffle-and-alexander-whitney-maps, eilenberg-zilber-theorem]
proof: full
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "25절, Theorem 25.15 와 Example 25.16, p. 71; 7절, Theorem 7.2, p. 20; 26절, pp. 73–74"
    checked: original
    note: "Theorem 25.15 는 주 아이디얼 정역 계수에서 (3)의 (i)과 (ii)를 공간의 쌍 없이 적은 것이며 갈라지지만 자연스럽지는 않다고 덧붙인다. 대수적 정리와 에일렌베르크–질버 정리를 합쳐 얻는다고 하고 갈라짐의 증명은 적지 않는다. 이 항목의 (5)는 낮은 차수의 호몰로지가 유한생성이라는 가정을 둔다. Example 25.16 이 (4)의 (ii)의 동형이다. Theorem 7.2 는 자연스럽고 쌍선형이며 0차에서 정해진 교차곱이 있다는 것이고, 바로 앞의 Lemma 7.1(p. 19)이 사슬의 곱에서 호몰로지류의 곱을 얻는 계산이다. 결합과 자리 바꿈은 7절(p. 20)과 26절(p. 74)에 가환 그림으로 적혀 있다. 이 항목은 섞기 사상의 등식으로 (2)를 증명하고 공간의 쌍까지 다룬다."
  - ref: rubio-sergeraert-constructive-homological-algebra
    loc: "8.2절, 단체집합의 곱의 호몰로지를 구하는 공식, p. 118"
    checked: original
    note: "출처는 정수 계수에서 두 공간의 곱의 호몰로지를 텐서곱의 직합과 첫째 꼬임곱의 직합을 더한 것으로 적고 다른 책을 인용하며, 이 직합 분해가 표준적(canonical)이지 않다고 덧붙인다. 증명은 적지 않는다. 오른쪽의 첨자는 (3)의 (i)과 같다."
  - ref: chen-napkin
    loc: "Application of cohomology 장, Cross product 절, tex/homology/cup-product.tex:636–742"
    checked: original
    note: "교차곱의 뜻을 설명하는 부분과, 원 둘의 곱에서 두 생성원의 교차곱이 2차 호몰로지의 생성원이라는 연습문제를 참고했다. 출처는 주 아이디얼 정역 계수에서 0이 아닌 두 류의 교차곱이 0이 아니라는 정리를 증명 없이 적는다. 반례 '0이 아닌 두 류의 교차곱이 0이 되는 경우'는 정수 계수에서 0이 아닌 두 류의 교차곱이 0 인 예이다. 같은 절의 뒤에서 텐서곱에서 나가는 준동형이 단사라고 고쳐 적은 것은 (3)의 (i)의 단사와 같은 내용이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "8.5 절, Example 8.5.2, p.180, Theorem 8.5.6, pp.181–182"
    checked: original
    note: "Theorem 8.5.6 은 정수 계수에서 공간 둘에 대한 (3)의 (i)과 (ii)이고, 갈라지지만 자연스럽지는 않다고 적는다. 단사인 쪽을 교차곱이라 부르고 에일렌베르크–질버 사상으로 적는 것도 이 항목과 같다. Example 8.5.2 는 유한 단체 복합체에서 체 계수일 때 꼬임 항이 사라진다는 것으로 (4)의 (ii)의 특수한 경우이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $X$, $X'$, $Y$, $Y'$, $Z$는 위상공간이며 $A \subseteq X$, $A' \subseteq X'$, $B \subseteq Y$이다. $p, q, r \ge 0$은 정수이다. 특이 사슬 복합체 $C(X; R)$와 $f_\sharp$은 [[singular-simplex-and-chain-complex|특이 단체와 특이 사슬 복합체]]의 것, $H_p(X; R)$와 첨가 사상 $\varepsilon$은 [[singular-homology|특이 호몰로지]]의 것, 쌍과 쌍의 사상, $C(X, A; R)$, $H_p(X, A; R)$, 상대 순환 $c$의 류 $[c]$, 연결 준동형 $\delta_p$는 [[relative-singular-homology|상대 특이 호몰로지]]의 것이다. $\kappa$는 [[tensor-product-of-chain-complexes|사슬 복합체의 텐서곱]]의 것이고, 섞기 사상 $\operatorname{EZ}$, $f \times g$, $\operatorname{sw}$, $\ell$은 [[shuffle-and-alexander-whitney-maps|섞기 사상과 알렉산더–휘트니 사상]]의 것, 쌍에서의 $\operatorname{EZ}_*$는 [[eilenberg-zilber-theorem|에일렌베르크–질버 정리]]의 (6)의 것이다. $\operatorname{Tor}_1^D$는 [[first-tor-module|첫째 꼬임곱 Tor₁]]의 것, 직합은 [[direct-sum-of-modules|가군의 유한 직합]]의 것이다. $H_p(X; R)$는 $[z]$를 $[z]$로 보내는 동형사상으로 $H_p(X, \emptyset; R)$와 같은 것으로 본다.

**호몰로지 교차곱.** $\alpha \in H_p(X, A; R)$, $\beta \in H_q(Y; R)$에 대하여
$$
\begin{aligned}
\alpha \times \beta &= \operatorname{EZ}_*\bigl(\kappa(\alpha \otimes \beta)\bigr) \\
&\in H_{p+q}(X \times Y, A \times Y; R)
\end{aligned}
$$
를 $\alpha$와 $\beta$의 **호몰로지 교차곱**(homology cross product)이라 한다. $\alpha \in H_p(X; R)$, $\beta \in H_q(Y, B; R)$일 때도 같은 식으로 $\alpha \times \beta \in H_{p+q}(X \times Y, X \times B; R)$를 정한다. $A = \emptyset$이나 $B = \emptyset$이면 $\alpha \times \beta \in H_{p+q}(X \times Y; R)$이고, (1)에 의해 두 정의의 값은 같다. 호몰로지류 사이의 $\times$는 늘 이 뜻이고, 함수 사이의 $f \times g$와 구별한다.

다음이 성립한다.

1. (사슬로 계산) $c$가 $(X, A)$의 상대 순환이고 $w \in Z_q(Y; R)$이면 $\operatorname{EZ}(c \otimes w)$는 $(X \times Y, A \times Y)$의 상대 순환이고
   $$
   [c] \times [w] = [\operatorname{EZ}(c \otimes w)]
   $$
   이다. $c \in Z_p(X; R)$이고 $w$가 $(Y, B)$의 상대 순환이면 $(X \times Y, X \times B)$에서 같은 식이 성립한다. $\alpha \times \beta$는 $\alpha$와 $\beta$ 각각에 대해 $R$-선형이다.
2. (교차곱의 성질) $\alpha \in H_p(X, A; R)$, $\beta \in H_q(Y; R)$, $\gamma \in H_r(Z; R)$라 하자.
   - (i) (자연성) $f : (X, A) \to (X', A')$이 쌍의 사상이고 $g : Y \to Y'$이 연속이면 $f \times g$는 쌍의 사상 $(X \times Y, A \times Y) \to (X' \times Y', A' \times Y')$이고
     $$
     (f \times g)_*(\alpha \times \beta) = f_*\alpha \times g_*\beta
     $$
     이다.
   - (ii) (점과의 곱) $y \in Y$이고 $k_y(x) = (x, y)$이면 $\alpha \times [y] = (k_y)_*\alpha$이다. $x \in X$이고 $j_x(y) = (x, y)$이면 $[x] \times \beta = (j_x)_*\beta$이다.
   - (iii) (사영) $\operatorname{pr}(x, y) = x$이면 $q \ge 1$일 때 $\operatorname{pr}_*(\alpha \times \beta) = 0$이고, $q = 0$이고 $\beta = [w]$일 때 $\operatorname{pr}_*(\alpha \times \beta) = \varepsilon(w)\alpha$이다.
   - (iv) (결합) $\ell_*\bigl((\alpha \times \beta) \times \gamma\bigr) = \alpha \times (\beta \times \gamma)$이다.
   - (v) (자리 바꿈) $\operatorname{sw}_*(\alpha \times \beta) = (-1)^{pq}\,\beta \times \alpha$이다.
   - (vi) (연결 준동형) $\delta_{p+q}(\alpha \times \beta) = \delta_p(\alpha) \times \beta$이다. $\alpha' \in H_p(X; R)$이고 $\beta' \in H_q(Y, B; R)$이면 $\delta_{p+q}(\alpha' \times \beta') = (-1)^p\,\alpha' \times \delta_q(\beta')$이다. 첫 식에서 $p = 0$이거나 둘째 식에서 $q = 0$이면 오른쪽은 $0$으로 읽는다.

   (i), (ii), (iv), (v)의 식은 상대 호몰로지의 류가 한 자리에만 있으면 그 자리가 어디이든 성립한다.
3. (퀴네트 완전열) $D$가 [[euclidean-domain|유클리드 정역]]이고 $n \ge 0$이 정수라 하자. 성분마다 $\alpha \otimes \beta$를 $\alpha \times \beta$로 보내어 더한 준동형을
   $$
   \begin{aligned}
   \Lambda_n :\ &\bigoplus_{p=0}^{n} H_p(X, A; D) \\
   &\qquad \otimes_D H_{n-p}(Y; D) \\
   &\to H_n(X \times Y, A \times Y; D)
   \end{aligned}
   $$
   이라 하고, [[algebraic-kunneth-theorem|대수적 퀴네트 정리]]의 (1)에서 $C = C(X, A; D)$, $E = C(Y; D)$로 둔 $\tau_n$으로 $\Theta_n = \tau_n \circ (\operatorname{EZ}_*)^{-1}$이라 하자.
   - (i) 다음은 [[exact-sequence-of-modules|짧은 완전열]]이다.
     $$
     \begin{aligned}
     0 &\to \bigoplus_{p=0}^{n} H_p(X, A; D) \\
     &\qquad \otimes_D H_{n-p}(Y; D) \\
     &\xrightarrow{\Lambda_n} H_n(X \times Y, A \times Y; D) \\
     &\xrightarrow{\Theta_n} \bigoplus_{p=0}^{n-1} \operatorname{Tor}_1^D\bigl( \\
     &\qquad H_p(X, A; D), \\
     &\qquad H_{n-1-p}(Y; D)\bigr) \to 0
     \end{aligned}
     $$
     $n = 0$이면 마지막 직합은 빈 직합이므로 $\Lambda_0$은 동형사상이다.
   - (ii) (자연성) (2)의 (i)의 $f$, $g$에 대하여, 성분마다 $f_* \otimes g_*$인 준동형을 $S_n$, 성분마다 $\operatorname{Tor}_1^D(f_*, g_*)$인 준동형을 $T_n$이라 하고 $X'$, $A'$, $Y'$의 것을 $\Lambda'_n$, $\Theta'_n$으로 쓰면 $(f \times g)_* \circ \Lambda_n = \Lambda'_n \circ S_n$이고 $\Theta'_n \circ (f \times g)_* = T_n \circ \Theta_n$이다.
   - (iii) (동형사상의 곱) (ii)에서 $0 \le p \le n$인 모든 $p$에 대해 $f_* : H_p(X, A; D) \to H_p(X', A'; D)$와 $g_* : H_p(Y; D) \to H_p(Y'; D)$가 동형사상이면, $n$차의 $(f \times g)_*$도 동형사상이다.
   - (iv) (둘째 자리의 쌍) $(X, A)$와 $Y$ 대신 $X$와 $(Y, B)$를 두고 $(X \times Y, A \times Y)$를 $(X \times Y, X \times B)$로 바꾸어도 (i)–(iii)과 아래의 (4), (5)가 성립한다.
4. (교차곱만 남는 경우)
   - (i) $0 \le p \le n - 1$인 모든 $p$에서 $H_p(X, A; D)$가 [[torsion-submodule|꼬임 없는 가군]]이거나, $0 \le q \le n - 1$인 모든 $q$에서 $H_q(Y; D)$가 꼬임 없는 가군이면 $\Lambda_n$은 동형사상이다.
   - (ii) $D$가 [[field|체]] $F$이면 모든 $n$에서 $\Lambda_n$은 동형사상이다. 이때 $0 \le p \le n$인 모든 $p$에서 $H_p(X, A; F)$와 $H_p(Y; F)$가 [[dimension-over-a-field|유한차원]]이면
     $$
     \begin{aligned}
     &\dim_F H_n(X \times Y, A \times Y; F) \\
     &\quad = \sum_{p=0}^{n} \bigl(\dim_F H_p(X, A; F) \\
     &\qquad\qquad \cdot \dim_F H_{n-p}(Y; F)\bigr)
     \end{aligned}
     $$
     이다.
   - (iii) (차원의 다항식) $F$가 체라 하자. 모든 $H_p(X, A; F)$가 유한차원이고 그 가운데 영가군이 아닌 것이 유한 개이면, $p$차 계수가 $\dim_F H_p(X, A; F)$인 [[polynomial-ring|정수 계수 다항식]]을 $P(X, A; F)$로 쓰고 $P(Y; F) = P(Y, \emptyset; F)$로 쓴다. $(X, A)$와 $Y$가 이 가정을 만족하면 $(X \times Y, A \times Y)$도 만족하고
     $$
     \begin{aligned}
     &P(X \times Y, A \times Y; F) \\
     &\quad = P(X, A; F)\,P(Y; F)
     \end{aligned}
     $$
     이다. 따라서 세 다항식에 $-1$을 대입한 값, 곧 차원에 $(-1)^p$을 곱하여 더한 정수들 사이에도 같은 곱셈 관계가 있다.
5. (갈라짐) $0 \le p \le n - 1$인 모든 $p$에서 $H_p(X, A; D)$와 $H_p(Y; D)$가 [[generated-submodule|유한생성]]이면 (3)의 (i)의 짧은 완전열은 [[split-exact-sequence|갈라진다]]. 따라서 이때 $H_n(X \times Y, A \times Y; D)$는 (3)의 (i)의 양쪽 끝의 두 직합을 더한 것과 동형이다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of modules, let $X$, $X'$, $Y$, $Y'$, $Z$ be topological spaces, and let $A \subseteq X$, $A' \subseteq X'$, $B \subseteq Y$. Let $p, q, r \ge 0$ be integers. The singular chain complex $C(X; R)$ and $f_\sharp$ are those of singular simplices and the singular chain complex, $H_p(X; R)$ and the augmentation $\varepsilon$ are those of singular homology, and pairs, maps of pairs, $C(X, A; R)$, $H_p(X, A; R)$, the class $[c]$ of a relative cycle $c$ and the connecting homomorphism $\delta_p$ are those of relative singular homology. $\kappa$ is that of the tensor product of chain complexes, the shuffle map $\operatorname{EZ}$, $f \times g$, $\operatorname{sw}$ and $\ell$ are those of the shuffle map and the Alexander–Whitney map, and $\operatorname{EZ}_*$ for pairs is that of item (6) of the Eilenberg–Zilber theorem. $\operatorname{Tor}_1^D$ is that of the first torsion product, and direct sums are finite direct sums of modules. We identify $H_p(X; R)$ with $H_p(X, \emptyset; R)$ by the isomorphism sending $[z]$ to $[z]$.

**Homology cross product.** For $\alpha \in H_p(X, A; R)$ and $\beta \in H_q(Y; R)$,
$$
\begin{aligned}
\alpha \times \beta &= \operatorname{EZ}_*\bigl(\kappa(\alpha \otimes \beta)\bigr) \\
&\in H_{p+q}(X \times Y, A \times Y; R)
\end{aligned}
$$
is called the **homology cross product** of $\alpha$ and $\beta$. For $\alpha \in H_p(X; R)$ and $\beta \in H_q(Y, B; R)$ the same formula defines $\alpha \times \beta \in H_{p+q}(X \times Y, X \times B; R)$. If $A = \emptyset$ or $B = \emptyset$, then $\alpha \times \beta \in H_{p+q}(X \times Y; R)$, and by (1) the two definitions give the same value. Between homology classes $\times$ always has this meaning, and is distinguished from $f \times g$ between functions.

The following hold.

1. (Computation with chains) If $c$ is a relative cycle of $(X, A)$ and $w \in Z_q(Y; R)$, then $\operatorname{EZ}(c \otimes w)$ is a relative cycle of $(X \times Y, A \times Y)$ and
   $$
   [c] \times [w] = [\operatorname{EZ}(c \otimes w)].
   $$
   If $c \in Z_p(X; R)$ and $w$ is a relative cycle of $(Y, B)$, the same formula holds in $(X \times Y, X \times B)$. $\alpha \times \beta$ is $R$-linear in each of $\alpha$ and $\beta$.
2. (Properties of the cross product) Let $\alpha \in H_p(X, A; R)$, $\beta \in H_q(Y; R)$, $\gamma \in H_r(Z; R)$.
   - (i) (Naturality) If $f : (X, A) \to (X', A')$ is a map of pairs and $g : Y \to Y'$ is continuous, then $f \times g$ is a map of pairs $(X \times Y, A \times Y) \to (X' \times Y', A' \times Y')$ and
     $$
     (f \times g)_*(\alpha \times \beta) = f_*\alpha \times g_*\beta.
     $$
   - (ii) (Product with a point) If $y \in Y$ and $k_y(x) = (x, y)$, then $\alpha \times [y] = (k_y)_*\alpha$. If $x \in X$ and $j_x(y) = (x, y)$, then $[x] \times \beta = (j_x)_*\beta$.
   - (iii) (Projection) Let $\operatorname{pr}(x, y) = x$. If $q \ge 1$, then $\operatorname{pr}_*(\alpha \times \beta) = 0$. If $q = 0$ and $\beta = [w]$, then $\operatorname{pr}_*(\alpha \times \beta) = \varepsilon(w)\alpha$.
   - (iv) (Associativity) $\ell_*\bigl((\alpha \times \beta) \times \gamma\bigr) = \alpha \times (\beta \times \gamma)$.
   - (v) (Swap) $\operatorname{sw}_*(\alpha \times \beta) = (-1)^{pq}\,\beta \times \alpha$.
   - (vi) (Connecting homomorphism) $\delta_{p+q}(\alpha \times \beta) = \delta_p(\alpha) \times \beta$. If $\alpha' \in H_p(X; R)$ and $\beta' \in H_q(Y, B; R)$, then $\delta_{p+q}(\alpha' \times \beta') = (-1)^p\,\alpha' \times \delta_q(\beta')$. If $p = 0$ in the first formula or $q = 0$ in the second, the right-hand side is read as $0$.

   The formulas in (i), (ii), (iv), (v) hold whenever at most one of the classes is a relative homology class, in whichever place it stands.
3. (Künneth exact sequence) Let $D$ be a Euclidean domain and $n \ge 0$ an integer. Let
   $$
   \begin{aligned}
   \Lambda_n :\ &\bigoplus_{p=0}^{n} H_p(X, A; D) \\
   &\qquad \otimes_D H_{n-p}(Y; D) \\
   &\to H_n(X \times Y, A \times Y; D)
   \end{aligned}
   $$
   be the sum of the homomorphisms sending $\alpha \otimes \beta$ to $\alpha \times \beta$ on each component, and let $\Theta_n = \tau_n \circ (\operatorname{EZ}_*)^{-1}$ with the $\tau_n$ of item (1) of the algebraic Künneth theorem for $C = C(X, A; D)$, $E = C(Y; D)$.
   - (i) The following is a short exact sequence.
     $$
     \begin{aligned}
     0 &\to \bigoplus_{p=0}^{n} H_p(X, A; D) \\
     &\qquad \otimes_D H_{n-p}(Y; D) \\
     &\xrightarrow{\Lambda_n} H_n(X \times Y, A \times Y; D) \\
     &\xrightarrow{\Theta_n} \bigoplus_{p=0}^{n-1} \operatorname{Tor}_1^D\bigl( \\
     &\qquad H_p(X, A; D), \\
     &\qquad H_{n-1-p}(Y; D)\bigr) \to 0
     \end{aligned}
     $$
     If $n = 0$, the last direct sum is empty, so $\Lambda_0$ is an isomorphism.
   - (ii) (Naturality) For $f$, $g$ as in (i) of (2), let $S_n$ be the homomorphism that is $f_* \otimes g_*$ on each component, let $T_n$ be the one that is $\operatorname{Tor}_1^D(f_*, g_*)$ on each component, and write $\Lambda'_n$, $\Theta'_n$ for the maps of $X'$, $A'$, $Y'$. Then $(f \times g)_* \circ \Lambda_n = \Lambda'_n \circ S_n$ and $\Theta'_n \circ (f \times g)_* = T_n \circ \Theta_n$.
   - (iii) (Products of isomorphisms) In (ii), if $f_* : H_p(X, A; D) \to H_p(X', A'; D)$ and $g_* : H_p(Y; D) \to H_p(Y'; D)$ are isomorphisms for all $p$ with $0 \le p \le n$, then $(f \times g)_*$ in degree $n$ is an isomorphism.
   - (iv) (Pair in the second place) (i)–(iii) and (4), (5) below also hold with $X$ and $(Y, B)$ in place of $(X, A)$ and $Y$, and $(X \times Y, X \times B)$ in place of $(X \times Y, A \times Y)$.
4. (When only cross products remain)
   - (i) If $H_p(X, A; D)$ is torsion-free for all $p$ with $0 \le p \le n - 1$, or $H_q(Y; D)$ is torsion-free for all $q$ with $0 \le q \le n - 1$, then $\Lambda_n$ is an isomorphism.
   - (ii) If $D$ is a field $F$, then $\Lambda_n$ is an isomorphism for all $n$. If moreover $H_p(X, A; F)$ and $H_p(Y; F)$ are finite-dimensional for all $p$ with $0 \le p \le n$, then
     $$
     \begin{aligned}
     &\dim_F H_n(X \times Y, A \times Y; F) \\
     &\quad = \sum_{p=0}^{n} \bigl(\dim_F H_p(X, A; F) \\
     &\qquad\qquad \cdot \dim_F H_{n-p}(Y; F)\bigr).
     \end{aligned}
     $$
   - (iii) (Polynomial of dimensions) Let $F$ be a field. If all $H_p(X, A; F)$ are finite-dimensional and only finitely many of them are nonzero, write $P(X, A; F)$ for the polynomial with integer coefficients whose coefficient of degree $p$ is $\dim_F H_p(X, A; F)$, and write $P(Y; F) = P(Y, \emptyset; F)$. If $(X, A)$ and $Y$ satisfy this assumption, so does $(X \times Y, A \times Y)$, and
     $$
     \begin{aligned}
     &P(X \times Y, A \times Y; F) \\
     &\quad = P(X, A; F)\,P(Y; F).
     \end{aligned}
     $$
     Hence the values of the three polynomials at $-1$, that is, the integers obtained by multiplying the dimensions by $(-1)^p$ and adding, satisfy the same multiplicative relation.
5. (Splitting) If $H_p(X, A; D)$ and $H_p(Y; D)$ are finitely generated for all $p$ with $0 \le p \le n - 1$, then the short exact sequence in (i) of (3) splits. Hence in this case $H_n(X \times Y, A \times Y; D)$ is isomorphic to the direct sum of the two direct sums at its ends.
:::

## 직관

$X$ 안의 선분과 $Y$ 안의 선분을 곱하면 $X \times Y$ 안의 사각형이 됩니다. 마찬가지로 $p$차원 순환과 $q$차원 순환을 곱하면 $p + q$차원 순환이 됩니다. 교차곱은 이 생각을 호몰로지류로 옮긴 것입니다. 단체끼리의 곱은 단체가 아닐 수 있으므로 섞기 사상으로 잘게 나누어 사슬로 만듭니다.

그렇다면 $X \times Y$의 호몰로지는 교차곱만으로 모두 나올까요? 체 계수에서는 그렇습니다. 정수 계수에서는 모자랄 수 있습니다. $z$와 $w$가 순환이고 $2z = \partial a$, $2w = \partial b$라 합시다. 그러면 $a \otimes w$와 $z \otimes b$는 둘 다 $2z \otimes w$를 부호만 빼고 경계로 가지므로, 둘을 부호를 맞추어 더하면 새 순환이 됩니다. $z$가 $p$차, $w$가 $q$차이면 이 순환은 $p + q + 1$차입니다. 두 공간의 꼬임이 겹칠 때 한 차수 위에 나타나는 이런 류를 $\operatorname{Tor}_1$이 셉니다.

증명에서 새로 할 일은 거의 없습니다. 대수적 퀴네트 정리는 사슬 복합체의 텐서곱을 다루고, 에일렌베르크–질버 정리는 그 텐서곱의 호몰로지가 곱공간의 호몰로지와 같다고 말합니다. 둘을 이으면 됩니다. 사슬 가군 $C_p(X, A; D)$가 꼬임 없다는 것만 쓰고, 공간에는 아무 조건도 붙이지 않습니다.

부호는 어디에서 올까요? 좌표 $p$개와 $q$개를 통째로 맞바꾸려면 이웃한 두 좌표를 $pq$번 맞바꾸면 됩니다. (2)의 (v)의 $(-1)^{pq}$이 그것입니다. (vi)의 $(-1)^p$은 경계를 취하는 일이 앞에 있는 $p$개의 좌표를 지나가면서 생깁니다.

(4)의 (iii)의 다항식을 체 $F$ 위의 푸앵카레 다항식이라고 부르기도 합니다. 콕세터 군의 길이를 세는 푸앵카레 다항식과는 다른 것입니다.

## 증명

:::idea
(1)은 정의를 사슬로 푼 것이고, (2)는 (1)로 옮긴 뒤 섞기 사상의 등식을 쓴다. (3)–(5)는 $\operatorname{EZ}_*$가 동형사상이라는 것으로 대수적 퀴네트 정리를 옮긴다.
:::

:::hint
$\Lambda_n$은 대수적 퀴네트 정리의 $\lambda_n$에 $\operatorname{EZ}_*$를 합성한 것이다.
:::

:::hint
(2)의 (iii)에서는 $Y$를 한 점으로 보내는 함수에 자연성을 쓴다.
:::

:::proof
$C(X; R)$를 $C(X)$로, $C(X, A; R)$를 $C(X, A)$로 줄여 쓰고, $c \in C_p(X)$의 $C_p(X, A)$에서의 잉여류를 $\bar{c}$로 쓴다.

**(1)** [[eilenberg-zilber-theorem|에일렌베르크–질버 정리]]의 (6)의 (i)의 사슬 사상을 $\Phi : C(X, A) \otimes C(Y) \to C(X \times Y, A \times Y)$라 하자. $\Phi$는 $\bar{\sigma} \otimes \tau$를 $\operatorname{EZ}(\sigma \otimes \tau)$의 잉여류로 보내고 $\Phi$와 $\operatorname{EZ}$는 준동형이므로, $\Phi(\bar{c} \otimes w)$는 $\operatorname{EZ}(c \otimes w)$의 잉여류이다. $c$가 상대 순환이면 $\bar{c}$는 순환이고, [[tensor-product-of-chain-complexes|사슬 복합체의 텐서곱]]의 (6)에 의해 $\bar{c} \otimes w$는 순환이며 $\kappa([c] \otimes [w])$는 그 류이다. 사슬 사상 $\Phi$는 순환을 순환으로 보내고 호몰로지에 $\operatorname{EZ}_*$를 유도하므로([[chain-map-and-induced-map|사슬 사상과 유도 사상]]) [[relative-singular-homology|상대 특이 호몰로지]]의 (1)에 의해 $\operatorname{EZ}(c \otimes w)$는 상대 순환이고, $[c] \times [w] = \operatorname{EZ}_*(\kappa([c] \otimes [w])) = [\operatorname{EZ}(c \otimes w)]$이다. 둘째 꼴도 에일렌베르크–질버 정리의 (6)의 (ii)의 사슬 사상으로 똑같이 보인다. $A = \emptyset$이거나 $B = \emptyset$이면 두 꼴의 값은 모두 $[\operatorname{EZ}(c \otimes w)]$이므로 두 정의가 일치한다. [[tensor-product-of-modules|가군의 텐서곱]]에서 $\alpha \otimes \beta$는 $\alpha$와 $\beta$ 각각에 대해 $R$-선형이고 $\kappa$와 $\operatorname{EZ}_*$는 준동형이므로 마지막 말이 성립한다.

**(2)** 상대 특이 호몰로지의 (1)에 의해 $\alpha = [c]$인 상대 순환 $c$가 있다. $\beta = [w]$, $\gamma = [u]$인 순환 $w$, $u$를 잡는다.

(i) $f \times g$의 두 성분은 $(x, y)$를 $f(x)$와 $g(y)$로 보내고, 이것은 사영에 $f$와 $g$를 합성한 것이다. 따라서 [[maps-into-a-product|사영과 곱으로 가는 함수]]의 (1)과 (2)에 의해 $f \times g$는 연속이고, $f(A) \subseteq A'$이므로 $(f \times g)(A \times Y) \subseteq A' \times Y'$이다. [[shuffle-and-alexander-whitney-maps|섞기 사상과 알렉산더–휘트니 사상]]의 (3)과 이 항목의 (1)에 의해
$$
\begin{aligned}
&(f \times g)_*(\alpha \times \beta) \\
&\quad = [(f \times g)_\sharp \operatorname{EZ}(c \otimes w)] \\
&\quad = [\operatorname{EZ}(f_\sharp(c) \otimes g_\sharp(w))] \\
&\quad = f_*\alpha \times g_*\beta
\end{aligned}
$$
이다.

(ii) 섞기 사상과 알렉산더–휘트니 사상의 (4)에 의해 모든 특이 단체 $\sigma$에서 $\operatorname{EZ}(\sigma \otimes y) = k_y \circ \sigma$이므로 $\operatorname{EZ}(c \otimes y) = (k_y)_\sharp(c)$이다. $k_y$는 연속이고(사영과 곱으로 가는 함수의 (4)) $k_y(A) \subseteq A \times Y$이므로 쌍의 사상이며, (1)에 의해 $\alpha \times [y] = (k_y)_*\alpha$이다. 마찬가지로 $\operatorname{EZ}(x \otimes w) = (j_x)_\sharp(w)$에서 둘째 식을 얻는다.

(iii) $S = \{s\}$를 한 점 공간, $g : Y \to S$를 하나뿐인 함수라 하고 $\operatorname{pr}'(x, s) = x$로 $\operatorname{pr}' : X \times S \to X$를 정하자. $\operatorname{pr} = \operatorname{pr}' \circ (i_X \times g)$이고 이들은 쌍의 사상이므로, (i)에 의해 $\operatorname{pr}_*(\alpha \times \beta) = \operatorname{pr}'_*(\alpha \times g_*\beta)$이다. $q \ge 1$이면 [[singular-homology|특이 호몰로지]]의 (3)에 의해 $H_q(S; R)$가 영가군이므로 $g_*\beta = 0$이고 값은 $0$이다. $q = 0$이면 $g_\sharp$은 $Y$의 모든 점을 $s$로 보내므로 $g_\sharp(w) = \varepsilon(w)s$이고 $g_*\beta = \varepsilon(w)[s]$이다. (1)의 선형성과 (ii)에 의해 $\alpha \times g_*\beta = \varepsilon(w)(k_s)_*\alpha$이고, $\operatorname{pr}' \circ k_s = i_X$이므로 값은 $\varepsilon(w)\alpha$이다.

(iv) $\ell$은 성분이 모두 사영의 합성이므로 연속이고 $(A \times Y) \times Z$를 $A \times (Y \times Z)$로 보낸다. 섞기 사상과 알렉산더–휘트니 사상의 (5)의 (ii)의 등식은 세 자리 각각에 대해 선형이므로 $\sigma$, $\tau$, $\upsilon$ 대신 $c$, $w$, $u$를 넣어도 성립한다. (1)을 네 번 쓰면
$$
\begin{aligned}
&\ell_*\bigl((\alpha \times \beta) \times \gamma\bigr) \\
&\quad = [\ell_\sharp \operatorname{EZ}(\operatorname{EZ}(c \otimes w) \otimes u)] \\
&\quad = [\operatorname{EZ}(c \otimes \operatorname{EZ}(w \otimes u))] \\
&\quad = \alpha \times (\beta \times \gamma)
\end{aligned}
$$
이다.

(v) $\operatorname{sw}$는 연속이고(사영과 곱으로 가는 함수의 (5)) $A \times Y$를 $Y \times A$로 보낸다. 사슬 복합체의 텐서곱의 (3)의 자리 바꿈은 $c \otimes w$를 $(-1)^{pq}\,w \otimes c$로 보내므로, 섞기 사상과 알렉산더–휘트니 사상의 (5)의 (i)에 의해 $\operatorname{sw}_\sharp \operatorname{EZ}(c \otimes w) = (-1)^{pq}\operatorname{EZ}(w \otimes c)$이다. 양변의 류를 취하면 (1)에 의해 $\operatorname{sw}_*(\alpha \times \beta) = (-1)^{pq}\,\beta \times \alpha$이다.

(vi) 에일렌베르크–질버 정리의 (6)의 두 등식을 교차곱으로 쓴 것이다.

마지막 말을 보이자. (i), (ii), (iv), (v)의 증명에서 쓴 사슬의 등식은 $c$, $w$, $u$가 순환인지 상대 순환인지와 관계없이 성립한다. 상대 호몰로지의 류가 다른 한 자리에 있으면 그 자리의 부분집합으로 쌍을 바꾸고 (1)의 해당하는 꼴을 쓰면 된다.

**(3)** 먼저 $C(X, A; D)$와 $C(Y; D)$는 음이 아닌 사슬 복합체이다. 상대 특이 호몰로지의 (1)의 (i)에 의해 모든 $C_p(X, A; D)$는 평탄하고, 유클리드 정역은 정역이므로 [[flat-modules-over-special-rings|국소환과 주 아이디얼 정역 위의 평탄 가군]]의 (3)에 의해 꼬임 없는 가군이다. 그러므로 $C = C(X, A; D)$, $E = C(Y; D)$에 [[algebraic-kunneth-theorem|대수적 퀴네트 정리]]를 쓸 수 있다.

(i) 대수적 퀴네트 정리의 $\lambda_n$은 $p$번째 성분의 $\alpha \otimes \beta$를 $\kappa(\alpha \otimes \beta)$로 보내므로 $\Lambda_n = \operatorname{EZ}_* \circ \lambda_n$이다. $\operatorname{EZ}_*$는 에일렌베르크–질버 정리의 (6)의 (i)에 의해 동형사상이다. 따라서 $\lambda_n$이 단사이므로 $\Lambda_n$은 단사이고, $\tau_n$이 전사이므로 $\Theta_n$은 전사이며, $\operatorname{Ker} \Theta_n = \operatorname{EZ}_*(\operatorname{Ker} \tau_n) = \operatorname{EZ}_*(\operatorname{Ran} \lambda_n) = \operatorname{Ran} \Lambda_n$이다. $n = 0$이면 $\lambda_0$이 동형사상이므로 $\Lambda_0$도 그렇다.

(ii) $f$는 $f_\sharp$의 몫으로 사슬 사상 $\bar{f} : C(X, A; D) \to C(X', A'; D)$를 주고, $H_p(\bar{f}) = f_*$이다. 섞기 사상과 알렉산더–휘트니 사상의 (3)에 의해 $(f \times g)_\sharp$이 상대 사슬에 주는 사슬 사상을 $\Phi$에 이은 것과, $\bar{f} \otimes g_\sharp$에 $X'$, $A'$, $Y'$의 $\Phi$를 이은 것은 모든 $\bar{\sigma} \otimes \tau$에서 같은 값을 갖는다. 이 원소들이 $C(X, A; D) \otimes C(Y; D)$를 생성하므로 두 사슬 사상은 같고
$$
\begin{aligned}
&(f \times g)_* \circ \operatorname{EZ}_* \\
&\quad = \operatorname{EZ}_* \circ H_n(\bar{f} \otimes g_\sharp)
\end{aligned}
$$
이다. 대수적 퀴네트 정리의 (2)의 두 등식에 $\operatorname{EZ}_*$와 그 역을 합성하면
$$
\begin{aligned}
&(f \times g)_* \circ \Lambda_n \\
&\quad = \operatorname{EZ}_* \circ H_n(\bar{f} \otimes g_\sharp) \circ \lambda_n \\
&\quad = \operatorname{EZ}_* \circ \lambda'_n \circ S_n = \Lambda'_n \circ S_n, \\
&\Theta'_n \circ (f \times g)_* \\
&\quad = \tau'_n \circ H_n(\bar{f} \otimes g_\sharp) \circ (\operatorname{EZ}_*)^{-1} \\
&\quad = T_n \circ \tau_n \circ (\operatorname{EZ}_*)^{-1} = T_n \circ \Theta_n
\end{aligned}
$$
이다.

(iii) 대수적 퀴네트 정리의 (5)에 의해 $H_n(\bar{f} \otimes g_\sharp)$은 동형사상이다. (ii)의 첫 등식에서 양쪽의 $\operatorname{EZ}_*$가 동형사상이므로 $(f \times g)_*$도 동형사상이다.

(iv) $C = C(X; D)$, $E = C(Y, B; D)$로 둔다. [[singular-simplex-and-chain-complex|특이 단체와 특이 사슬 복합체]]의 (5)에 의해 $C_p(X; D)$는 평탄하므로 꼬임 없고, 에일렌베르크–질버 정리의 (6)의 (ii)가 동형사상 $\operatorname{EZ}_*$를 준다. 위와 아래의 나머지 논증은 그대로이다.

**(4)** (i)과 (ii) $\Lambda_n = \operatorname{EZ}_* \circ \lambda_n$이고 $\operatorname{EZ}_*$는 동형사상이므로, $\Lambda_n$이 동형사상인 것은 정확히 $\lambda_n$이 동형사상일 때이다. 대수적 퀴네트 정리의 (3)의 (i)과 (ii)가 각각의 경우에 $\lambda_n$이 동형사상임을 말한다. 체는 유클리드 정역이므로 (3)의 기호를 쓸 수 있다. 차원의 공식은 같은 정리의 (3)의 (ii)의 것에 $H_n(X \times Y, A \times Y; F) \cong H_n(C(X, A; F) \otimes_F C(Y; F))$를 쓴 것이다.

(iii) $a_p = \dim_F H_p(X, A; F)$, $b_q = \dim_F H_q(Y; F)$라 하고, $p > M$이면 $a_p = 0$, $q > N$이면 $b_q = 0$인 정수 $M, N \ge 0$을 잡자. (ii)에 의해 모든 $n \ge 0$에서 $H_n(X \times Y, A \times Y; F)$는 유한차원이고 그 차원은 $\sum_{p=0}^{n} a_p b_{n-p}$이다. $n > M + N$이면 각 항에서 $p > M$이거나 $n - p > N$이므로 이 합은 $0$이다. 그러므로 $(X \times Y, A \times Y)$도 가정을 만족한다. 이 합은 [[polynomial-ring|다항식환]]의 곱의 정의에서 $P(X, A; F)\,P(Y; F)$의 $n$차 계수이므로 등식이 성립한다. $-1$을 대입하는 것은 [[evaluation-homomorphism|대입 준동형]]의 (2)에 의해 곱을 지키고, 같은 항목의 (1)에 의해 값은 $\sum_p (-1)^p a_p$의 꼴이다.

**(5)** 대수적 퀴네트 정리의 (4)의 (ii)에 의해 $\lambda_n$과 $\tau_n$의 짧은 완전열이 갈라진다. 곧 $\tau_n \circ s$가 항등함수인 준동형 $s$가 있다. 그러면 $\Theta_n \circ (\operatorname{EZ}_* \circ s) = \tau_n \circ s$도 항등함수이므로 (3)의 (i)의 짧은 완전열도 갈라진다. 마지막 말은 [[split-exact-sequence|갈라지는 짧은 완전열]]의 (1)에서 나온다.
:::

## 예시와 반례

:::example[원통과 두 끝]
$\mathbb{B}^1 = [-1, 1]$이고 $\mathbb{S}^0 = \{1, -1\}$입니다. [[singular-homology-of-balls-and-spheres|공과 구면의 특이 호몰로지]]의 (4)의 (iii)의 류 $[\lambda] \in H_1(\mathbb{B}^1, \mathbb{S}^0; R)$은 $\delta_1[\lambda] = [1] - [-1]$을 만족합니다. 임의의 공간 $Y$와 $\beta \in H_q(Y; R)$에 대하여 (2)의 (vi)과 (ii)를 차례로 쓰면
$$
\begin{aligned}
&\delta_{q+1}([\lambda] \times \beta) \\
&\quad = ([1] - [-1]) \times \beta \\
&\quad = (j_1)_*\beta - (j_{-1})_*\beta
\end{aligned}
$$
입니다. 여기서 $j_1$과 $j_{-1}$은 $Y$를 $\mathbb{S}^0 \times Y$의 두 끝으로 보내는 함수입니다. $[\lambda] \times \beta$는 $\beta$로 만든 원통이고 그 경계는 두 밑면의 차입니다.

계수가 유클리드 정역 $D$이면 이것이 전부입니다. $H_p(\mathbb{B}^1, \mathbb{S}^0; D)$는 $p = 1$에서 $[\lambda]$가 생성하는 $D$와 동형인 가군이고 다른 차수에서는 영가군이므로, (4)의 (i)과 [[tensor-product-with-a-quotient-ring|R/I 와의 텐서곱]]의 (1)에 의해 $n \ge 1$일 때 $\beta$를 $[\lambda] \times \beta$로 보내는 $H_{n-1}(Y; D) \to H_n(\mathbb{B}^1 \times Y, \mathbb{S}^0 \times Y; D)$는 동형사상입니다.
:::

:::example[원 둘의 곱에서 좌표를 바꾸기]
$\alpha$가 $H_1(\mathbb{S}^1; \mathbb{Z}) \cong \mathbb{Z}$의 생성원이라 합시다. [[singular-homology-of-balls-and-spheres|공과 구면의 특이 호몰로지]]의 (1)과 [[singular-homology|특이 호몰로지]]의 (4)에 의해 $\mathbb{S}^1$의 정수 계수 호몰로지는 $0$차와 $1$차에서 $\mathbb{Z}$와 동형이고 나머지 차수에서 영가군입니다. 그래서 (4)의 (i)에 의해 $\Lambda_2$는 동형사상이고, 정의역에서 영가군이 아닌 성분은 $H_1 \otimes H_1$ 하나입니다. 따라서 $H_2(\mathbb{S}^1 \times \mathbb{S}^1; \mathbb{Z}) \cong \mathbb{Z}$이고 $\alpha \times \alpha$가 이것을 생성합니다. (2)의 (v)에 의해
$$
\begin{aligned}
\operatorname{sw}_*(\alpha \times \alpha) &= (-1)^{1 \cdot 1}\,\alpha \times \alpha \\
&= -(\alpha \times \alpha)
\end{aligned}
$$
입니다. 두 좌표를 맞바꾸는 함수는 이 생성원의 부호를 뒤집습니다. $H_2$에 항등함수와 다른 준동형을 유도하므로 [[homotopy-invariance-of-singular-homology|특이 호몰로지의 호모토피 불변성]]의 (2)에 의해 이 함수는 항등함수와 [[homotopy-of-maps|호모토픽]]하지 않습니다.
:::

:::counterexample[교차곱의 합으로 쓸 수 없는 류]
[[circle-with-a-disk-attached|원에 원판을 n바퀴로 붙인 공간]]의 $\mathbf{M}_n$은 경로연결이고 기본군이 [[integers-modulo-n|법 n의 정수]] $\mathbb{Z}_n$과 동형입니다. 이 군은 아벨군이므로 [[first-singular-homology-and-fundamental-group|1차 특이 호몰로지와 기본군]]의 (2)에 의해 $H_1(\mathbf{M}_n; \mathbb{Z}) \cong \mathbb{Z}_n$입니다. $X = Y = \mathbf{M}_2$이고 계수가 $\mathbb{Z}$일 때 $\Theta_3$의 공역에서 $p = 1$인 성분은 [[tor-of-cyclic-modules|순환 가군과 유한생성 아벨군의 Tor₁]]의 (4)의 (i)에 의해
$$
\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}_2, \mathbb{Z}_2) \cong \mathbb{Z}_2
$$
와 동형입니다. $\Theta_3$은 전사이므로 영 준동형이 아니고, 그 핵인 $\Lambda_3$의 상은 $H_3(\mathbf{M}_2 \times \mathbf{M}_2; \mathbb{Z})$ 전체가 아닙니다. 두 인자의 호몰로지류를 아무리 곱하고 더해도 나오지 않는 $3$차의 류가 있습니다. $\mathbf{M}_2$의 $2$차 이상의 호몰로지를 몰라도 이만큼은 알 수 있습니다.
:::

:::counterexample[0이 아닌 두 류의 교차곱이 0이 되는 경우]
$\alpha$가 $H_1(\mathbf{M}_2; \mathbb{Z}) \cong \mathbb{Z}_2$의 $0$이 아닌 원소이고 $\beta$가 $H_1(\mathbf{M}_3; \mathbb{Z}) \cong \mathbb{Z}_3$의 $0$이 아닌 원소라 합시다. $2\alpha = 0$이고 $3\beta = 0$이므로 (1)의 선형성에 의해
$$
\begin{aligned}
\alpha \times \beta &= 3(\alpha \times \beta) - 2(\alpha \times \beta) \\
&= \alpha \times (3\beta) - (2\alpha) \times \beta \\
&= 0
\end{aligned}
$$
입니다. $\Lambda_2$가 단사인데도 이런 일이 생기는 까닭은 $\alpha \otimes \beta$가 이미 $0$이기 때문입니다. 단사라는 말은 텐서곱의 원소에 대한 것이고 두 류의 짝에 대한 것이 아닙니다.
:::

## 확인 질문

:::check[$Y$가 한 점 공간이면 (3)의 완전열은 무엇을 말하는가?]
$Y = \{y\}$이면 $H_0(Y; D)$는 $[y]$가 생성하는 $D$와 동형인 가군이고 다른 차수에서는 영가군입니다. 모두 꼬임 없는 가군이므로 (4)의 (i)에 의해 $\Lambda_n$은 동형사상이고, 완전열에서 $\operatorname{Tor}_1^D$의 직합은 영가군입니다. (2)의 (ii)에 의해 $\Lambda_n$은 $\alpha \otimes [y]$를 $(k_y)_*\alpha$로 보냅니다. 곧 [[homeomorphism|위상동형사상]] $k_y : X \to X \times \{y\}$가 상대 호몰로지에 동형사상을 유도한다는 말입니다.
:::

:::check[체 계수에서도 0이 아닌 두 류의 교차곱이 0일 수 있는가?]
$F$가 체이고 $H_p(X; F)$와 $H_q(Y; F)$가 유한차원이며 $\alpha \in H_p(X; F)$, $\beta \in H_q(Y; F)$가 둘 다 $0$이 아니라고 합시다. $\alpha \times \beta$는 $0$일 수 있습니까?

---

없습니다. 유한차원 벡터공간에는 길이가 유한한 기저가 있으므로 [[tensor-product-of-free-modules|자유 가군의 텐서곱]]의 (5)에 의해 $\alpha \otimes \beta \ne 0$이고, $\Lambda_{p+q}$가 단사이므로 $\alpha \times \beta \ne 0$입니다. 위의 둘째 반례에서는 계수가 정수여서 $\alpha \otimes \beta$가 $0$이 될 수 있었습니다.
:::
