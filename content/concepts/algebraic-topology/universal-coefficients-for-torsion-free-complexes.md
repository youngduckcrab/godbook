---
title: 꼬임 없는 사슬 복합체의 보편 계수 정리
title_en: Universal Coefficients for Torsion-Free Chain Complexes
aliases: [꼬임 없는 사슬 복합체, 사슬 복합체와 가군의 텐서곱, 무한 생성 사슬 복합체의 보편 계수 정리, universal coefficient theorem for torsion-free complexes, universal coefficient theorem for free chain complexes, chain complex with coefficients]
kind: theorem
field: algebraic-topology
msc: ["55U20", "18G35"]
level: grad
summary: "유클리드 정역 위의 사슬 복합체에서 모든 차수의 가군이 꼬임 없으면, 유한생성이 아니어도 계수를 바꾼 호몰로지가 텐서곱과 Tor₁ 로 이루어진 짧은 완전열에 들어간다. 완전열과 자연성을 증명하고, 한 차수 아래의 호몰로지가 유한생성이면 갈라짐을 보이며, 호몰로지의 동형이 모든 계수에서 유지된다는 것과 체 계수의 차원 공식을 끌어낸다."
requires: [euclidean-domain, euclidean-domain-is-a-pid, field, integers-modulo-n, ring-homomorphism, module, module-homomorphism, kernel-and-image-of-module-homomorphism, generated-submodule, first-isomorphism-theorem-for-modules, direct-sum-of-modules, free-module, free-module-on-a-set, finitely-generated-module-is-quotient-of-free, submodules-of-free-module-over-euclidean-domain, torsion-submodule, exact-sequence-of-modules, split-exact-sequence, five-lemma, tensor-product-of-modules, tensor-product-of-module-homomorphisms, tensor-product-with-a-quotient-ring, tensor-product-and-direct-sums, right-exactness-of-tensor-product, flat-module, flat-modules-over-special-rings, flatness-in-exact-sequences, first-tor-module, tor-of-cyclic-modules, chain-complex, chain-map-and-induced-map, chain-homotopy, universal-coefficient-theorem, dimension-over-a-field, rank-nullity-over-a-field]
proof: full
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "24절, Theorem 24.1 과 그 앞의 구성, pp. 65–67; Example 24.2 와 Remark 24.3, p. 67"
    checked: original
    note: "출처의 정리는 주 아이디얼 정역 R 위의 사슬 복합체에서 모든 C_n 이 자유 가군일 때 (2)의 완전열이 있고 자연스러우며 갈라진다는 것이다. 출처는 계수 가군 M 의 자유 분해 0 → F₁ → F₀ → M → 0 을 C 에 텐서곱한 긴 완전열에서 완전열을 얻는다. 이 항목은 유클리드 정역 위에서 자유 가군 대신 꼬임 없는 가군을 가정하고, 계수 가군을 분해하지 않고 순환 가군과 경계 가군의 평탄성에서 완전열을 얻는다. 갈라짐은 (4)의 세 가정 가운데 하나가 있을 때만 말한다. Example 24.2 는 사영평면에서 구면으로 가는 사상으로 갈라짐을 자연스럽게 고를 수 없다는 것을 보이고, '계수를 바꾸면 영이 아니게 되는 사슬 사상'은 그 완전열을 사슬 복합체로 옮긴 것과 같은 모양이다. Remark 24.3 은 C_n 이 자유 가군이 아닌 ℤ 위의 반례와 k[d]/d² 위의 반례를 연습문제로 낸다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "8.4 절, Theorem 8.4.3, Theorem 8.4.4, Example 8.4.3, Example 8.4.4, p.178"
    checked: original
    note: "Theorem 8.4.3 은 자유 아벨군의 사슬 복합체와 아벨군 계수에서 (2)의 완전열을 증명 없이 적고, 자연스러우며 갈라지지만 갈라짐은 자연스럽지 않다고 덧붙인다. Theorem 8.4.4 는 이웃한 두 차수에서 호몰로지 동형이면 계수를 바꾸어도 동형이라는 것으로 (6)과 같은 내용이다. 두 예는 원환면과 클라인 병의 법 2 계수 호몰로지를 이 완전열로 구한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$D$가 [[euclidean-domain|유클리드 정역]]이고 $C$가 $D$-가군의 [[chain-complex|사슬 복합체]]이며 $N$, $N_1$이 [[module|가군]]의 뜻에서 $D$-가군, $p$와 $q$가 정수라 하자. **모든 $C_q$가 [[torsion-submodule|꼬임 없는 가군]]이라고 가정한다.** $C_q$는 유한생성이 아니어도 되고, 영가군이 아닌 $C_q$가 무한히 많아도 된다. 준동형, 동형사상, 항등함수 $i_M$은 [[module-homomorphism|가군 준동형]]의 것, $\operatorname{Ker}$와 $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것, 유한생성은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것, 짧은 완전열은 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것, 갈라진다는 말은 [[split-exact-sequence|갈라지는 짧은 완전열]]의 것, 직합은 [[direct-sum-of-modules|가군의 유한 직합]]의 것이다. 사슬 사상과 유도 사상은 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 것, 사슬 호모토피는 [[chain-homotopy|사슬 호모토피]]의 것이다. 텐서곱은 [[tensor-product-of-modules|가군의 텐서곱]]의 것, 준동형의 텐서곱은 [[tensor-product-of-module-homomorphisms|준동형의 텐서곱]]의 것, 평탄하다는 말은 [[flat-module|평탄 가군]]의 것이다. 평탄 표시, $\operatorname{Tor}_\varepsilon(N)$, $\operatorname{Tor}_1^D$, 동형사상 $c_\varepsilon : \operatorname{Tor}_1^D(M, N) \to \operatorname{Tor}_\varepsilon(N)$은 [[first-tor-module|첫째 꼬임곱 Tor₁]]의 것이다.

**기호.** $Z_q = Z_q(C)$, $B_q = B_q(C)$, $H_q = H_q(C)$로 줄여 쓴다. $j_q : B_q \to Z_q$와 $k_q : Z_q \to C_q$는 포함 함수, $\rho_q : Z_q \to H_q$는 표준 준동형이고, $\partial'_q : C_q \to B_{q-1}$은 $\partial_q$의 공역을 $B_{q-1}$로 줄인 것이다. 곧 $\partial_q = k_{q-1} \circ j_{q-1} \circ \partial'_q$이다. 다른 사슬 복합체 $C'$의 것은 $j'_q$, $\rho'_q$처럼 프라임을 붙여 쓴다.

1. (계수 가군) 이 번호에서는 $C_q$가 꼬임 없다는 가정을 쓰지 않고, $D$를 단위원을 갖는 아무 가환환으로 바꾸어도 된다.
   - (i) $D$-가군 $C_q \otimes_D N$과 준동형 $\partial_q \otimes i_N$은 사슬 복합체를 이룬다. 이것을 $C \otimes_D N$으로 쓴다.
   - (ii) $f : C \to C'$이 $D$-가군의 사슬 사상이고 $\psi : N \to N_1$이 준동형이면 $f_q \otimes \psi$들은 사슬 사상 $C \otimes_D N \to C' \otimes_D N_1$이다. 이것을 $f \otimes \psi$로 쓴다.
   - (iii) $h$가 $f$에서 $g$로의 사슬 호모토피이면 $h_q \otimes \psi$들은 $f \otimes \psi$에서 $g \otimes \psi$로의 사슬 호모토피이다.
2. (보편 계수 완전열)
   - (i) $Z_q$와 $B_q$는 평탄하고 $\varepsilon_q : 0 \to B_q \xrightarrow{j_q} Z_q \xrightarrow{\rho_q} H_q \to 0$은 $H_q$의 평탄 표시이다. 따라서 $\operatorname{Tor}_{\varepsilon_q}(N) = \operatorname{Ker}(j_q \otimes i_N) \subseteq B_q \otimes_D N$이다.
   - (ii) 모든 $z \in Z_p$, $y \in N$에서 $\rho_p(z) \otimes y$를 $k_p(z) \otimes y$의 호몰로지류로 보내는 준동형 $\lambda : H_p \otimes_D N \to H_p(C \otimes_D N)$이 정확히 하나 있다.
   - (iii) $w \in Z_p(C \otimes_D N)$이면 $(\partial'_p \otimes i_N)(w) \in \operatorname{Tor}_{\varepsilon_{p-1}}(N)$이고, $w$의 호몰로지류를 이 값으로 보내는 준동형 $\mu : H_p(C \otimes_D N) \to \operatorname{Tor}_{\varepsilon_{p-1}}(N)$이 정확히 하나 있다.
   - (iv) $\tau = (c_{\varepsilon_{p-1}})^{-1} \circ \mu$로 두면
     $$
     \begin{aligned}
     0 &\to H_p \otimes_D N \\
     &\xrightarrow{\ \lambda\ } H_p(C \otimes_D N) \\
     &\xrightarrow{\ \tau\ } \operatorname{Tor}_1^D(H_{p-1}, N) \to 0
     \end{aligned}
     $$
     은 짧은 완전열이다. $\tau$를 $\mu$로, $\operatorname{Tor}_1^D(H_{p-1}, N)$을 $\operatorname{Tor}_{\varepsilon_{p-1}}(N)$으로 바꾼 열도 그렇다.
3. (자연성) (2)의 $\lambda$, $\tau$를 $\lambda_{C,N}$, $\tau_{C,N}$으로 쓴다. $C'$도 모든 $C'_q$가 꼬임 없는 사슬 복합체이고 $f : C \to C'$이 사슬 사상, $\psi : N \to N_1$이 준동형이면
   $$
   \begin{aligned}
   &H_p(f \otimes \psi) \circ \lambda_{C,N} \\
   &\quad = \lambda_{C',N_1} \circ (H_p(f) \otimes \psi), \\
   &\tau_{C',N_1} \circ H_p(f \otimes \psi) \\
   &\quad = \operatorname{Tor}_1^D(H_{p-1}(f), \psi) \circ \tau_{C,N}
   \end{aligned}
   $$
   이다.
4. (갈라짐)
   - (i) $r \circ k_p = i_{Z_p}$인 준동형 $r : C_p \to Z_p$가 주어지면, $w \in Z_p(C \otimes_D N)$의 호몰로지류를 $\bigl((\rho_p \circ r) \otimes i_N\bigr)(w)$로 보내는 준동형 $\lambda'_r : H_p(C \otimes_D N) \to H_p \otimes_D N$이 정확히 하나 있고 $\lambda'_r \circ \lambda$는 항등함수이다. 따라서 모든 $N$에서 (2)의 짧은 완전열은 갈라진다.
   - (ii) $B_{p-1}$이 유한생성이면 (i)의 $r$가 있다. 특히 $C_p$가 유한생성이면 그렇다.
   - (iii) $H_{p-1}$이 유한생성이면, $C_p$와 $B_{p-1}$이 유한생성이 아니어도 모든 $N$에서 (2)의 짧은 완전열은 갈라진다.

   이 세 경우에는 $H_p(C \otimes_D N) \cong (H_p \otimes_D N) \oplus \operatorname{Tor}_1^D(H_{p-1}, N)$이다. 이 항목은 세 가정이 모두 없을 때 갈라지는지는 말하지 않는다.
5. (Tor₁ 이 사라지는 경우) $N$이나 $H_{p-1}$이 꼬임 없는 가군이면 $\lambda : H_p \otimes_D N \to H_p(C \otimes_D N)$은 동형사상이다. 특히 $C_{p-1}$이 영가군이면 그렇다.
6. (모든 계수에서의 동형) $C'$도 모든 $C'_q$가 꼬임 없는 사슬 복합체이고 $f : C \to C'$이 사슬 사상이라 하자. $H_p(f)$와 $H_{p-1}(f)$가 동형사상이면 모든 $N$에서 $H_p(f \otimes i_N)$은 동형사상이다. 특히 $H_p$와 $H_{p-1}$이 영가군이면 모든 $N$에서 $H_p(C \otimes_D N)$은 영가군이다.
7. (체 계수) $D = \mathbb{Z}$이고 $F$가 [[field|체]]라 하자. $F$는 정수 $m$을 $m \cdot 1$로 보내는 [[ring-homomorphism|환 준동형]] $\mathbb{Z} \to F$로 $\mathbb{Z}$-가군으로 보고, $H_q(C \otimes_{\mathbb{Z}} F)$는 $x \otimes a$를 $x \otimes sa$로 보내는 사슬 사상 $i_C \otimes m_s$($s \in F$, $m_s(a) = sa$)가 유도하는 사상을 $s$의 스칼라배로 하는 $F$ 위의 벡터공간으로 본다. $\dim_F$는 [[dimension-over-a-field|체 위의 차원]]의 것이다. $H_q$가 유한생성인 $q$마다
   $$
   H_q \cong \mathbb{Z}^{b_q} \oplus \mathbb{Z}_{d_1} \oplus \cdots \oplus \mathbb{Z}_{d_n}
   $$
   인 정수 $b_q, n \ge 0$과 자연수 $d_1, \dots, d_n$를 잡고, $d_1, \dots, d_n$ 가운데 $F$에서 $0$이 되는 것의 개수를 $u_q$라 하자($\mathbb{Z}_d$는 [[integers-modulo-n|법 n의 정수]]이다).
   - (i) $H_p$와 $H_{p-1}$이 유한생성이면 $\dim_F H_p(C \otimes_{\mathbb{Z}} F) = b_p + u_p + u_{p-1}$이다.
   - (ii) 모든 $H_q$가 유한생성이고 유한 개의 $q$를 빼고 $H_q$가 영가군이면, 유한 개의 $q$를 빼고 $H_q(C \otimes_{\mathbb{Z}} F)$가 영가군이고
     $$
     \begin{aligned}
     &\sum_{q} (-1)^q \dim_F H_q(C \otimes_{\mathbb{Z}} F) \\
     &\quad = \sum_{q} (-1)^q b_q
     \end{aligned}
     $$
     이다. 합은 어느 한쪽의 항이 $0$이 아닌 유한 개의 $q$에 걸친다. 오른쪽은 $F$와 관계없다.
:::

:::english
Let $D$ be a Euclidean domain, $C$ a chain complex of $D$-modules, $N$ and $N_1$ $D$-modules in the sense of the module entry, and $p$, $q$ integers. **Assume that every $C_q$ is torsion-free.** The $C_q$ need not be finitely generated, and infinitely many of them may be nonzero. Homomorphisms, isomorphisms and the identity functions $i_M$ are those of module homomorphisms, $\operatorname{Ker}$ and $\operatorname{Ran}$ those of the kernel and image of a module homomorphism; finitely generated is as for generated submodules, short exact sequences are as for exact sequences of modules, splitting is as for split short exact sequences, and direct sums are finite direct sums of modules. Chain maps and induced maps, and chain homotopies, are those of the corresponding entries. Tensor products of modules and of homomorphisms, and flatness, are those of the corresponding entries. Flat presentations, $\operatorname{Tor}_\varepsilon(N)$, $\operatorname{Tor}_1^D$ and the isomorphism $c_\varepsilon : \operatorname{Tor}_1^D(M, N) \to \operatorname{Tor}_\varepsilon(N)$ are those of the first torsion product.

**Notation.** We abbreviate $Z_q = Z_q(C)$, $B_q = B_q(C)$, $H_q = H_q(C)$. The maps $j_q : B_q \to Z_q$ and $k_q : Z_q \to C_q$ are the inclusions, $\rho_q : Z_q \to H_q$ is the canonical homomorphism, and $\partial'_q : C_q \to B_{q-1}$ is $\partial_q$ with codomain restricted to $B_{q-1}$; thus $\partial_q = k_{q-1} \circ j_{q-1} \circ \partial'_q$. The data of another chain complex $C'$ are written with primes, as in $j'_q$, $\rho'_q$.

1. (Coefficient modules) In this item the assumption that the $C_q$ are torsion-free is not used, and $D$ may be replaced by any commutative ring with identity.
   - (i) The $D$-modules $C_q \otimes_D N$ and the homomorphisms $\partial_q \otimes i_N$ form a chain complex, written $C \otimes_D N$.
   - (ii) If $f : C \to C'$ is a chain map of $D$-modules and $\psi : N \to N_1$ is a homomorphism, the $f_q \otimes \psi$ form a chain map $C \otimes_D N \to C' \otimes_D N_1$, written $f \otimes \psi$.
   - (iii) If $h$ is a chain homotopy from $f$ to $g$, the $h_q \otimes \psi$ form a chain homotopy from $f \otimes \psi$ to $g \otimes \psi$.
2. (Universal coefficient sequence)
   - (i) $Z_q$ and $B_q$ are flat, and $\varepsilon_q : 0 \to B_q \xrightarrow{j_q} Z_q \xrightarrow{\rho_q} H_q \to 0$ is a flat presentation of $H_q$. Hence $\operatorname{Tor}_{\varepsilon_q}(N) = \operatorname{Ker}(j_q \otimes i_N) \subseteq B_q \otimes_D N$.
   - (ii) There is exactly one homomorphism $\lambda : H_p \otimes_D N \to H_p(C \otimes_D N)$ sending $\rho_p(z) \otimes y$ to the homology class of $k_p(z) \otimes y$ for all $z \in Z_p$ and $y \in N$.
   - (iii) If $w \in Z_p(C \otimes_D N)$, then $(\partial'_p \otimes i_N)(w) \in \operatorname{Tor}_{\varepsilon_{p-1}}(N)$, and there is exactly one homomorphism $\mu : H_p(C \otimes_D N) \to \operatorname{Tor}_{\varepsilon_{p-1}}(N)$ sending the homology class of $w$ to this value.
   - (iv) With $\tau = (c_{\varepsilon_{p-1}})^{-1} \circ \mu$,
     $$
     \begin{aligned}
     0 &\to H_p \otimes_D N \\
     &\xrightarrow{\ \lambda\ } H_p(C \otimes_D N) \\
     &\xrightarrow{\ \tau\ } \operatorname{Tor}_1^D(H_{p-1}, N) \to 0
     \end{aligned}
     $$
     is a short exact sequence. So is the sequence with $\tau$ replaced by $\mu$ and $\operatorname{Tor}_1^D(H_{p-1}, N)$ by $\operatorname{Tor}_{\varepsilon_{p-1}}(N)$.
3. (Naturality) Write $\lambda_{C,N}$, $\tau_{C,N}$ for the $\lambda$, $\tau$ of (2). If $C'$ is also a chain complex with every $C'_q$ torsion-free, $f : C \to C'$ is a chain map and $\psi : N \to N_1$ is a homomorphism, then
   $$
   \begin{aligned}
   &H_p(f \otimes \psi) \circ \lambda_{C,N} \\
   &\quad = \lambda_{C',N_1} \circ (H_p(f) \otimes \psi), \\
   &\tau_{C',N_1} \circ H_p(f \otimes \psi) \\
   &\quad = \operatorname{Tor}_1^D(H_{p-1}(f), \psi) \circ \tau_{C,N}.
   \end{aligned}
   $$
4. (Splitting)
   - (i) If a homomorphism $r : C_p \to Z_p$ with $r \circ k_p = i_{Z_p}$ is given, there is exactly one homomorphism $\lambda'_r : H_p(C \otimes_D N) \to H_p \otimes_D N$ sending the homology class of $w \in Z_p(C \otimes_D N)$ to $\bigl((\rho_p \circ r) \otimes i_N\bigr)(w)$, and $\lambda'_r \circ \lambda$ is the identity. Hence the short exact sequence of (2) splits for every $N$.
   - (ii) If $B_{p-1}$ is finitely generated, an $r$ as in (i) exists. This is the case in particular if $C_p$ is finitely generated.
   - (iii) If $H_{p-1}$ is finitely generated, then the short exact sequence of (2) splits for every $N$, even if $C_p$ and $B_{p-1}$ are not finitely generated.

   In these three cases $H_p(C \otimes_D N) \cong (H_p \otimes_D N) \oplus \operatorname{Tor}_1^D(H_{p-1}, N)$. This entry does not say whether the sequence splits when none of the three assumptions holds.
5. (When Tor₁ vanishes) If $N$ or $H_{p-1}$ is torsion-free, $\lambda : H_p \otimes_D N \to H_p(C \otimes_D N)$ is an isomorphism. This holds in particular if $C_{p-1}$ is the zero module.
6. (Isomorphisms with all coefficients) Let $C'$ also be a chain complex with every $C'_q$ torsion-free and $f : C \to C'$ a chain map. If $H_p(f)$ and $H_{p-1}(f)$ are isomorphisms, then $H_p(f \otimes i_N)$ is an isomorphism for every $N$. In particular, if $H_p$ and $H_{p-1}$ are zero modules, $H_p(C \otimes_D N)$ is the zero module for every $N$.
7. (Field coefficients) Let $D = \mathbb{Z}$ and let $F$ be a field. Regard $F$ as a $\mathbb{Z}$-module through the ring homomorphism $\mathbb{Z} \to F$ sending $m$ to $m \cdot 1$, and regard $H_q(C \otimes_{\mathbb{Z}} F)$ as a vector space over $F$ in which scalar multiplication by $s \in F$ is the map induced by the chain map $i_C \otimes m_s$ sending $x \otimes a$ to $x \otimes sa$ ($m_s(a) = sa$). Here $\dim_F$ is the dimension over a field. For each $q$ with $H_q$ finitely generated choose integers $b_q, n \ge 0$ and positive integers $d_1, \dots, d_n$ with
   $$
   H_q \cong \mathbb{Z}^{b_q} \oplus \mathbb{Z}_{d_1} \oplus \cdots \oplus \mathbb{Z}_{d_n},
   $$
   and let $u_q$ be the number of those among $d_1, \dots, d_n$ that become $0$ in $F$ (here $\mathbb{Z}_d$ denotes the integers modulo $d$).
   - (i) If $H_p$ and $H_{p-1}$ are finitely generated, then $\dim_F H_p(C \otimes_{\mathbb{Z}} F) = b_p + u_p + u_{p-1}$.
   - (ii) If every $H_q$ is finitely generated and $H_q$ is the zero module for all but finitely many $q$, then $H_q(C \otimes_{\mathbb{Z}} F)$ is the zero module for all but finitely many $q$ and
     $$
     \begin{aligned}
     &\sum_{q} (-1)^q \dim_F H_q(C \otimes_{\mathbb{Z}} F) \\
     &\quad = \sum_{q} (-1)^q b_q.
     \end{aligned}
     $$
     The sums run over the finitely many $q$ for which a term on either side is nonzero. The right-hand side does not depend on $F$.
:::

## 직관

단체 복합체의 [[universal-coefficient-theorem|보편 계수 정리]]는 사슬군이 유한한 기저를 갖는다는 것을 썼습니다. 그래서 순환 가군을 사슬군에서 떼어 낼 수 있었습니다. 하지만 공간에서 만드는 사슬 복합체는 기저가 무한집합일 때가 많습니다. 그러면 떼어 내는 준동형을 어떻게 고를지부터 문제가 됩니다.

완전열만 얻으려면 떼어 낼 필요가 없습니다. 필요한 것은 $0 \to Z_p \to C_p \to B_{p-1} \to 0$에 $N$을 텐서곱해도 왼쪽 끝이 단사로 남는다는 것뿐이고, 이것은 오른쪽 끝 $B_{p-1}$이 평탄하면 됩니다. 유클리드 정역 위에서는 꼬임 없는 가군이 곧 평탄 가군이고, $B_{p-1}$은 꼬임 없는 $C_{p-1}$의 부분가군입니다. 그래서 아무것도 고르지 않고 증명이 끝까지 갑니다. 단체 복합체의 사슬군은 꼬임 없는 가군이므로 이 정리는 단체 복합체의 완전열과 그 자연성, 갈라짐을 포함합니다.

갈라짐에는 무엇인가를 골라야 합니다. (4)의 (iii)은 고를 것을 유한 개로 줄이는 방법입니다. $\operatorname{Tor}_1^D(H_{p-1}, N)$은 $H_{p-1}$의 어느 평탄 표시로도 계산되므로, $H_{p-1}$이 유한생성이면 유한한 기저를 갖는 작은 표시를 쓰고 그 기저의 원소마다 $C_p$의 사슬을 하나씩만 고르면 됩니다. 사슬 가군은 커도 호몰로지가 작으면 충분합니다.

(6)은 사슬 사상 하나가 모든 호몰로지에서 동형을 주면 계수를 어떻게 바꾸어도 동형을 준다는 말입니다. 계수마다 따로 확인할 필요가 없습니다.

## 증명

:::idea
$B_{p-1}$이 평탄하므로 $0 \to Z_p \to C_p \to B_{p-1} \to 0$은 $N$을 텐서곱해도 짧은 완전열이다. 그래서 $\partial_p \otimes i_N$의 핵과 상이 $Z_p \otimes_D N$과 $B_{p-1} \otimes_D N$의 말로 적히고, $H_p(C \otimes_D N)$은 $j_p \otimes i_N$의 여핵과 $j_{p-1} \otimes i_N$의 핵으로 나뉜다.
:::

:::hint
$k_{p-1} \otimes i_N$이 단사이면 $(\partial_p \otimes i_N)(w) = 0$은 $(\partial'_p \otimes i_N)(w)$에 대한 어떤 조건과 같은가?
:::

:::hint
(4)의 (iii)에서는 $H_{p-1}$의 표시 $0 \to K \to D^n \to H_{p-1} \to 0$을 $\varepsilon_{p-1}$로 보내고, $K$의 기저의 상을 $\partial'_p$로 들어 올린다.
:::

:::proof
준동형의 텐서곱의 합성과 합은 [[tensor-product-of-module-homomorphisms|준동형의 텐서곱]]의 (2)와 (3)으로 계산한다. $i = i_N$으로 쓴다.

**(1)** (i) $(\partial_{q-1} \otimes i) \circ (\partial_q \otimes i) = (\partial_{q-1} \circ \partial_q) \otimes i$이고 $\partial_{q-1} \circ \partial_q$는 영 준동형이므로 이 합성도 영 준동형이다. (ii) $(\partial^{C'}_q \otimes i_{N_1}) \circ (f_q \otimes \psi) = (\partial^{C'}_q \circ f_q) \otimes \psi = (f_{q-1} \circ \partial_q) \otimes \psi = (f_{q-1} \otimes \psi) \circ (\partial_q \otimes i)$이다. (iii) $g_q - f_q = \partial^{C'}_{q+1} \circ h_q + h_{q-1} \circ \partial_q$의 양쪽에 $\psi$를 텐서곱하면
$$
\begin{aligned}
&g_q \otimes \psi - f_q \otimes \psi \\
&\quad = (\partial^{C'}_{q+1} \otimes i_{N_1}) \circ (h_q \otimes \psi) \\
&\qquad + (h_{q-1} \otimes \psi) \circ (\partial_q \otimes i)
\end{aligned}
$$
이다.

**(2)** (i) $Z_q$와 $B_q$는 꼬임 없는 가군 $C_q$의 부분가군이므로 [[torsion-submodule|꼬임 부분가군]]의 (4)에 의해 꼬임 없는 가군이다. $D$는 [[euclidean-domain-is-a-pid|유클리드 정역은 주 아이디얼 정역]]의 (3)에 의해 주 아이디얼 정역이므로 [[flat-modules-over-special-rings|주 아이디얼 정역 위의 평탄 가군]]의 (4)에 의해 둘은 평탄하다. $\varepsilon_q$는 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 (4)의 (i)에 의해 짧은 완전열이고 가운데 항이 평탄하므로 평탄 표시이다.

$\partial'_q$는 전사이고 핵이 $Z_q$이므로 완전열 항목의 (4)의 (ii)에 의해 $0 \to Z_q \xrightarrow{k_q} C_q \xrightarrow{\partial'_q} B_{q-1} \to 0$은 짧은 완전열이다. 오른쪽 끝 $B_{q-1}$이 평탄하므로 [[flatness-in-exact-sequences|완전열과 평탄성]]의 (1)의 (i)에 의해
$$
\begin{aligned}
0 &\to Z_q \otimes_D N \xrightarrow{k_q \otimes i} C_q \otimes_D N \\
&\xrightarrow{\partial'_q \otimes i} B_{q-1} \otimes_D N \to 0
\end{aligned}
$$
도 짧은 완전열이다. 이것을 (가)라 하자. 모든 정수 $q$에서 성립한다.

$\mathcal{Z} = Z_p(C \otimes_D N)$, $\mathcal{B} = B_p(C \otimes_D N)$이라 하자. $\partial_p \otimes i = (k_{p-1} \otimes i) \circ (j_{p-1} \otimes i) \circ (\partial'_p \otimes i)$이고 (가)에 의해 $k_{p-1} \otimes i$가 단사이므로, $w \in \mathcal{Z}$인 것은 정확히 $(\partial'_p \otimes i)(w) \in \operatorname{Ker}(j_{p-1} \otimes i) = \operatorname{Tor}_{\varepsilon_{p-1}}(N)$일 때이다. (가)에 의해 $\partial'_p \otimes i$는 전사이고 핵이 $\operatorname{Ran}(k_p \otimes i)$이므로, 이것을 $\mathcal{Z}$로 제한한 준동형은 $\mathcal{Z}$를 $\operatorname{Tor}_{\varepsilon_{p-1}}(N)$ 위로 보내고 핵이 $\operatorname{Ran}(k_p \otimes i)$이다. 또 $\partial_{p+1} \otimes i = (k_p \otimes i) \circ (j_p \otimes i) \circ (\partial'_{p+1} \otimes i)$이고 $\partial'_{p+1} \otimes i$가 전사이므로
$$
\mathcal{B} = (k_p \otimes i)\bigl(\operatorname{Ran}(j_p \otimes i)\bigr)
$$
이다. 따라서 $\mathcal{B} \subseteq \operatorname{Ran}(k_p \otimes i) \subseteq \mathcal{Z}$이다.

(iii) $\mathcal{B}$가 위의 제한의 핵에 포함되므로 [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (1)에 의해 $\mu$가 정확히 하나 있고, $\mu$는 전사이며 $\operatorname{Ker} \mu = \operatorname{Ran}(k_p \otimes i)/\mathcal{B}$이다.

(ii) $B_p \xrightarrow{j_p} Z_p \xrightarrow{\rho_p} H_p \to 0$은 완전하므로 [[right-exactness-of-tensor-product|텐서곱의 오른쪽 완전성]]의 (1)에 의해 $\rho_p \otimes i$는 전사이고 핵은 $\operatorname{Ran}(j_p \otimes i)$이다. $v \in Z_p \otimes_D N$을 $(k_p \otimes i)(v) + \mathcal{B}$로 보내는 준동형을 $\omega : Z_p \otimes_D N \to \mathcal{Z}/\mathcal{B}$라 하자. $k_p \otimes i$가 단사이므로 $\omega(v) = 0$인 것은 정확히 $v \in \operatorname{Ran}(j_p \otimes i)$일 때이다. 곧 $\omega$와 $\rho_p \otimes i$는 핵이 같다. 제1 동형 정리의 (3)에 의해 $H_p \otimes_D N$은 $(Z_p \otimes_D N)/\operatorname{Ran}(j_p \otimes i)$와 동형이므로, 같은 정리의 (1)에 의해 $\lambda \circ (\rho_p \otimes i) = \omega$인 준동형 $\lambda$가 정확히 하나 있고 $\lambda$는 단사이다. 순수 텐서 $z \otimes y$에서 읽으면 진술의 식이다. $\rho_p(z) \otimes y$ 꼴의 원소가 $H_p \otimes_D N$을 생성하므로 진술의 식을 만족하는 준동형은 하나뿐이다.

(iv) $\lambda$는 단사이고 $\operatorname{Ran} \lambda = \operatorname{Ran} \omega = \operatorname{Ran}(k_p \otimes i)/\mathcal{B} = \operatorname{Ker} \mu$이며 $\mu$는 전사이다. 완전열 항목의 (3)에 의해 $\lambda$와 $\mu$의 열은 짧은 완전열이다. $c_{\varepsilon_{p-1}}$은 [[first-tor-module|첫째 꼬임곱 Tor₁]]의 (3)의 (vi)에 의해 동형사상이므로 $\mu$를 $\tau$로 바꾸어도 그렇다.

**(3)** 첫째 식은 $\rho_p(z) \otimes y$에서 양쪽이 모두 $f_p(z) \otimes \psi(y)$의 호몰로지류인 것으로 확인된다. 둘째 식을 보자. $f_{p-1}$은 순환을 순환으로, 경계를 경계로 보내므로 제한하여 $f_Z : Z_{p-1} \to Z_{p-1}(C')$과 $f_B : B_{p-1} \to B_{p-1}(C')$을 얻는다. $\rho'_{p-1} \circ f_Z = H_{p-1}(f) \circ \rho_{p-1}$이고 $j'_{p-1} \circ f_B = f_Z \circ j_{p-1}$이다. $u = H_{p-1}(f)$로 쓰고, $C'$에 대한 평탄 표시를 $\varepsilon'_{p-1}$로 쓰자. 첫째 꼬임곱 Tor₁의 (3)의 (ii)에 의해 $u$가 주는 준동형 $u^N_{\varepsilon_{p-1},\varepsilon'_{p-1}}$은 $f_B \otimes i_N$의 제한이다.

$w \in \mathcal{Z}$라 하고 $t = (\partial'_p \otimes i)(w)$로 두자. $C'$에 대한 $\partial'_p$를 $\partial''_p$로 쓰면 $\partial''_p \circ f_p = f_B \circ \partial'_p$이다. 그러므로 $(f_p \otimes \psi)(w)$의 호몰로지류를 $C'$와 $N_1$에 대한 $\mu$로 보낸 값은
$$
\begin{aligned}
&(f_B \otimes \psi)(t) \\
&\quad = (f_B \otimes i_{N_1})\bigl((i_{B_{p-1}} \otimes \psi)(t)\bigr) \\
&\quad = u^{N_1}_{\varepsilon_{p-1},\varepsilon'_{p-1}}\bigl(\operatorname{Tor}_{\varepsilon_{p-1}}(\psi)(t)\bigr)
\end{aligned}
$$
이다. 첫째 꼬임곱 Tor₁의 (4)의 (iv)의 두 식을 차례로 쓰면
$$
\begin{aligned}
&u^{N_1}_{\varepsilon_{p-1},\varepsilon'_{p-1}} \circ \operatorname{Tor}_{\varepsilon_{p-1}}(\psi) \circ c_{\varepsilon_{p-1}} \\
&\quad = c_{\varepsilon'_{p-1}} \circ \operatorname{Tor}_1^D(u, i_{N_1}) \\
&\qquad \circ \operatorname{Tor}_1^D(i_{H_{p-1}}, \psi)
\end{aligned}
$$
이고, 오른쪽의 뒤 두 준동형의 합성은 (4)의 (i)에 의해 $\operatorname{Tor}_1^D(u, \psi)$이다. $t = c_{\varepsilon_{p-1}}(\tau_{C,N}(w \text{의 류}))$를 넣고 양쪽에 $(c_{\varepsilon'_{p-1}})^{-1}$을 합성하면 둘째 식이다.

**(4)** (i) $r$와 $\partial_{p+1}$에 대하여 $r \circ \partial_{p+1} = r \circ k_p \circ j_p \circ \partial'_{p+1} = j_p \circ \partial'_{p+1}$이고 $\rho_p \circ j_p$는 영 준동형이므로, $(\rho_p \circ r) \otimes i$는 $\mathcal{B}$에서 $0$이다. 제1 동형 정리의 (1)에 의해 $\lambda'_r$가 정확히 하나 있다. $\lambda'_r\bigl(\lambda(\rho_p(z) \otimes y)\bigr) = \rho_p(r(k_p(z))) \otimes y = \rho_p(z) \otimes y$이므로 $\lambda'_r \circ \lambda$는 항등함수이다. 갈라지는 짧은 완전열의 (1)의 (ii)에 의해 (2)의 열은 갈라진다.

(ii) $B_{p-1}$은 꼬임 없는 가군이므로 유한생성이면 주 아이디얼 정역 위의 평탄 가군의 (4)에 의해 [[free-module|자유 가군]], 곧 길이가 유한한 기저가 있는 가군이다. 갈라지는 짧은 완전열의 (4)에 의해 $0 \to Z_p \to C_p \to B_{p-1} \to 0$은 갈라지고, 그 (1)의 (ii)가 $r$를 준다. $C_p$가 유한생성이면 전사 $\partial'_p$의 상 $B_{p-1}$도 생성원의 상으로 생성된다.

(iii) $\varepsilon = \varepsilon_{p-1}$로 쓴다. [[finitely-generated-module-is-quotient-of-free|유한생성 가군은 Rⁿ의 몫]]의 (2)에 의해 $n \ge 0$과 전사 준동형 $\pi : D^n \to H_{p-1}$이 있다. $K = \operatorname{Ker} \pi$라 하고 $l : K \to D^n$을 포함 함수라 하자. $\eta : 0 \to K \xrightarrow{l} D^n \xrightarrow{\pi} H_{p-1} \to 0$은 $H_{p-1}$의 평탄 표시이고, [[submodules-of-free-module-over-euclidean-domain|유클리드 정역 위 자유 가군의 부분가군]]의 (2)에 의해 $K$에는 길이가 유한한 기저 $b_1, \dots, b_m$이 있다.

$1 \le k \le n$마다 $\rho_{p-1}(z_k) = \pi(e_k)$인 $z_k \in Z_{p-1}$을 고르고, $h : D^n \to Z_{p-1}$을 $h(e_k) = z_k$인 준동형이라 하자. $\rho_{p-1} \circ h = \pi$이므로 $h$는 $K$를 $\operatorname{Ker} \rho_{p-1} = B_{p-1}$ 안으로 보낸다. 제한한 준동형을 $h_K : K \to B_{p-1}$이라 하면 $j_{p-1} \circ h_K = h \circ l$이다. 첫째 꼬임곱 Tor₁의 (3)의 (ii)와 (iv)에 의해 $h_K \otimes i$는 동형사상 $\theta : \operatorname{Tor}_\eta(N) \to \operatorname{Tor}_\varepsilon(N)$으로 제한된다. 이것은 $H_{p-1}$의 항등함수가 주는 준동형이다.

$1 \le k \le m$마다 $\partial'_p(c_k) = h_K(b_k)$인 $c_k \in C_p$를 고르고, $g : K \to C_p$를 $g(b_k) = c_k$인 준동형이라 하자. 그러면 $\partial'_p \circ g = h_K$이다. $w \in \operatorname{Tor}_\eta(N) \subseteq K \otimes_D N$이면 $(\partial'_p \otimes i)\bigl((g \otimes i)(w)\bigr) = (h_K \otimes i)(w) = \theta(w) \in \operatorname{Tor}_\varepsilon(N)$이므로 $(g \otimes i)(w) \in \mathcal{Z}$이고, 그 호몰로지류의 $\mu$의 값은 $\theta(w)$이다. 따라서 $t \in \operatorname{Tor}_\varepsilon(N)$을 $(g \otimes i)(\theta^{-1}(t))$의 호몰로지류로 보내는 준동형은 $\mu$의 열의 단면이다. $c_\varepsilon$과 합성하면 $\tau$의 열의 단면이 된다.

마지막 동형은 갈라지는 짧은 완전열의 (1)이다.

**(5)** $N$이 꼬임 없으면 주 아이디얼 정역 위의 평탄 가군의 (4)에 의해 평탄하므로 단사 $j_{p-1}$에 대하여 $j_{p-1} \otimes i$는 단사이다. $H_{p-1}$이 꼬임 없으면 평탄하므로 $\varepsilon_{p-1}$에 완전열과 평탄성의 (1)의 (i)을 써서 $j_{p-1} \otimes i$가 단사이다. 두 경우 모두 $\operatorname{Tor}_{\varepsilon_{p-1}}(N) = \{0\}$이므로 (2)의 (iv)에 의해 $\lambda$는 전사이고 단사이다. $C_{p-1}$이 영가군이면 $H_{p-1}$도 영가군이고, 영가군은 꼬임 없는 가군이다.

**(6)** $H_p(f) \otimes i_N$은 준동형의 텐서곱의 (5)의 (ii)에 의해, $\operatorname{Tor}_1^D(H_{p-1}(f), i_N)$은 첫째 꼬임곱 Tor₁의 (4)의 (i)에 의해 동형사상이다. (3)에 의해 이 둘과 $H_p(f \otimes i_N)$은 (2)의 두 짧은 완전열 사이에서 [[five-lemma|다섯 보조정리]]의 (4)의 가정을 만족하므로, 그 (iii)에 의해 $H_p(f \otimes i_N)$은 동형사상이다. $H_p$와 $H_{p-1}$이 영가군이면 (2)의 짧은 완전열의 양쪽 끝이 영가군이므로([[first-tor-module|첫째 꼬임곱 Tor₁]]의 (5)) 가운데도 영가군이다.

**(7)** $\mathbb{Z}$-가군 $M$에 대하여 $M \otimes_{\mathbb{Z}} F$는 [[universal-coefficient-theorem|호몰로지의 보편 계수 정리]]의 (5)의 (i)에 의해 $s(x \otimes a) = x \otimes sa$인 $F$ 위의 벡터공간이고, $M$의 준동형 $\varphi$마다 $\varphi \otimes i_F$는 $F$-선형이다. 따라서 $C \otimes_{\mathbb{Z}} F$의 순환과 경계, $\operatorname{Tor}_{\varepsilon_{p-1}}(F)$는 부분공간이고, $\lambda$와 $\mu$는 (2)의 (ii), (iii)의 식에 의해 $F$-선형이다.

$H_q$가 유한생성이라 하고 $b = b_q$로 쓰자. 주어진 동형으로 전사 준동형 $\pi : \mathbb{Z}^{b+n} \to H_q$를 얻는다. 그 핵은 처음 $b$개의 성분이 $0$이고 $b + k$번째 성분이 $d_k\mathbb{Z}$에 속하는 원소 전체이므로, $l(e_k) = d_ke_{b+k}$인 단사 준동형 $l : \mathbb{Z}^n \to \mathbb{Z}^{b+n}$의 상이다. 따라서 $\eta_q : 0 \to \mathbb{Z}^n \xrightarrow{l} \mathbb{Z}^{b+n} \xrightarrow{\pi} H_q \to 0$은 $H_q$의 평탄 표시이다. [[tensor-product-and-direct-sums|텐서곱과 직합]]의 (2)와 [[tensor-product-with-a-quotient-ring|R/I와의 텐서곱]]의 (1)로 $\mathbb{Z}^m \otimes_{\mathbb{Z}} F$를 $F^m$으로 보면 이 동형은 $F$-선형이고, $l \otimes i_F$는 $(x_1, \dots, x_n)$를 처음 $b$개의 성분이 $0$이고 $b + k$번째 성분이 $d_kx_k$인 원소로 보내는 선형사상이다. 그 핵의 차원은 $u_q$이고 상의 차원은 $n - u_q$이다. 텐서곱의 오른쪽 완전성의 (1)에 의해 $H_q \otimes_{\mathbb{Z}} F$는 $F^{b+n}$를 이 상으로 나눈 몫과 $F$-선형으로 동형이므로 차원이 $b_q + u_q$이다. 또 (4)의 (iii)의 증명에서처럼 $\operatorname{Tor}_{\eta_q}(F)$에서 $\operatorname{Tor}_{\varepsilon_q}(F)$로 가는 동형사상은 $h_K \otimes i_F$ 꼴의 제한이어서 $F$-선형이고, 따라서 $\dim_F \operatorname{Tor}_{\varepsilon_q}(F) = u_q$이다.

(i) $\lambda$와 $\mu$의 짧은 완전열에서 양쪽 끝은 유한차원이다. 왼쪽 기저의 상과 오른쪽 기저의 올림이 가운데를 생성하므로 가운데도 유한차원이고, $\mu$에 [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (2)를 쓰면 $\dim_F H_p(C \otimes_{\mathbb{Z}} F) = (b_p + u_p) + u_{p-1}$이다.

(ii) $H_q$가 영가군이면 $b_q = 0$이고 모든 $d_k$가 $1$이므로 $u_q = 0$이다. 따라서 $b_q$와 $u_q$는 유한 개의 $q$를 빼고 $0$이고, (i)에 의해 $H_q(C \otimes_{\mathbb{Z}} F)$도 그렇다. 합을 나누면
$$
\begin{aligned}
&\sum_q (-1)^q(b_q + u_q + u_{q-1}) \\
&\quad = \sum_q (-1)^qb_q + \sum_q (-1)^qu_q \\
&\qquad - \sum_q (-1)^{q-1}u_{q-1}
\end{aligned}
$$
이고 끝의 두 합은 같아서 지워진다.
:::

## 예시와 반례

:::example[정수 계수에서는 영이 아니고 법 2 계수에서는 모두 영인 호몰로지]
$C_1 = C_0 = \mathbb{Z}^{(\mathbb{N})}$([[free-module-on-a-set|집합 위의 자유 가군]])이고 나머지 $C_q$는 영가군이며 $\partial_1(e_n) = e_n - 2e_{n+1}$인 사슬 복합체를 봅시다. $C_0$과 $C_1$은 유한생성이 아니지만 꼬임 없는 가군입니다.

$0$이 아닌 $x = \sum a_ne_n$에서 $a_n \ne 0$인 가장 작은 $n$을 잡으면 $\partial_1(x)$의 $e_n$의 계수도 $a_n$이므로 $\partial_1$은 단사이고, $H_1(C)$는 영가군입니다. $A = \{m/2^k : m \in \mathbb{Z},\ k \ge 0\} \subseteq \mathbb{Q}$라 하고 $e_n$을 $1/2^n$으로 보내는 전사 준동형 $C_0 \to A$를 생각합니다. 이것은 $e_n - 2e_{n+1}$을 $0$으로 보냅니다. $C_0$의 원소는 경계를 빼면 충분히 큰 $n$ 하나로 $ae_n$ 꼴이 되고, $a/2^n = 0$이면 $a = 0$입니다. 따라서 핵은 정확히 $B_0(C)$이고 $H_0(C) \cong A$입니다.

$A$는 꼬임 없는 가군이므로 (5)에 의해 모든 $N$에서 $H_1(C \otimes_{\mathbb{Z}} N)$은 $H_1(C) \otimes_{\mathbb{Z}} N$과 동형이어서 영가군이고, $H_0(C \otimes_{\mathbb{Z}} N) \cong A \otimes_{\mathbb{Z}} N$입니다. $N = \mathbb{Z}_2$이면 이것은 [[tensor-product-with-a-quotient-ring|R/I와의 텐서곱]]의 (2)에 의해 $A/2A$와 동형이고, $A = 2A$이므로 영가군입니다. $N = \mathbb{Q}$이면, $\mathbb{Q}$가 평탄하므로 $A \otimes_{\mathbb{Z}} \mathbb{Q}$는 $\mathbb{Q} \otimes_{\mathbb{Z}} \mathbb{Q}$ 안에 들어가고, $a \otimes y$를 $ay$로 보내는 $A \otimes_{\mathbb{Z}} \mathbb{Q} \to \mathbb{Q}$가 동형사상이어서 $1$차원입니다. 그래서 (7)의 (ii)의 왼쪽과 같은 합이 $\mathbb{Z}_2$에서는 $0$, $\mathbb{Q}$에서는 $1$입니다. $A$는 유한생성이 아니어서 (7)의 가정을 만족하지 않습니다.
:::

:::counterexample[계수를 바꾸면 영이 아니게 되는 사슬 사상]
$C$를 $C_2 = C_1 = \mathbb{Z}$, $\partial_2(x) = 2x$이고 나머지가 영가군인 사슬 복합체, $C'$을 $C'_2 = \mathbb{Z}$이고 나머지가 영가군인 사슬 복합체라 합시다. $f_2 = i_{\mathbb{Z}}$이고 나머지 $f_q$가 영 준동형인 $f$는 사슬 사상입니다. $H_2(C)$와 $H_1(C')$이 영가군이므로 모든 $H_q(f)$는 영 준동형입니다.

그런데 $N = \mathbb{Z}_2$이면 $C \otimes_{\mathbb{Z}} \mathbb{Z}_2$의 경계 사상은 모두 $0$이고 $H_2(f \otimes i_N)$은 $\mathbb{Z}_2$에서 $\mathbb{Z}_2$로 가는 동형사상입니다. 그래서 모든 $H_q(f)$를 알아도 $H_2(f \otimes i_N)$이 정해지지는 않습니다. $f$와 영 사슬 사상은 모든 호몰로지에 같은 사상을 유도하지만 계수를 바꾸면 다른 사상을 유도하기 때문입니다. 따라서 (4)의 동형을 모든 사슬 사상에 대해 자연스럽게 고를 수도 없습니다. 그럴 수 있다면 $H_2(f \otimes i_N)$이 $H_2(f) \otimes i_N$과 $\operatorname{Tor}_1^{\mathbb{Z}}(H_1(f), i_N)$의 직합과 맞아야 하는데 둘 다 영 준동형입니다.
:::

:::counterexample[꼬임이 있는 사슬 가군]
$C_0 = \mathbb{Z}_2$이고 나머지 $C_q$가 영가군인 $\mathbb{Z}$-가군의 사슬 복합체와 $N = \mathbb{Z}_2$를 봅시다. $C_1$이 영가군이므로 $H_1(C \otimes_{\mathbb{Z}} N)$은 영가군입니다. 그러나 [[tor-of-cyclic-modules|순환 가군과 유한생성 아벨군의 Tor₁]]의 (4)의 (i)에 의해 $\operatorname{Tor}_1^{\mathbb{Z}}(H_0(C), N) \cong \mathbb{Z}_2$입니다. $p = 1$일 때 (2)의 (iv)와 같은 모양의 짧은 완전열은 있을 수 없습니다. 모든 $C_q$가 꼬임 없다는 가정이 깨졌습니다.
:::

:::counterexample[법 4의 정수 위에서는 호몰로지가 모두 영이어도 계수를 바꾸면 영이 아닐 수 있다]
$R = \mathbb{Z}_4$는 정역이 아닙니다. 모든 정수 $q$에서 $C_q = R$이고 $\partial_q(x) = [2]x$인 $R$-가군의 사슬 복합체를 봅시다. $[2]$를 곱하는 사상의 핵과 상은 둘 다 $\{[0], [2]\}$이므로 모든 $H_q(C)$가 영가군입니다. $N = R/[2]R$을 텐서곱하면 $C_q \otimes_R N \cong N$이고 경계 사상은 $[2]$를 곱하는 것이므로 모두 $0$입니다. 따라서 모든 $H_q(C \otimes_R N)$은 원소가 $2$개입니다. 모든 $C_q$가 $R$ 자신이어서 평탄한데도 (6)의 마지막 문장이 거짓입니다. 여기서는 $B_q(C) = [2]R$이 평탄하지 않습니다.
:::

## 확인 질문

:::check[$C$가 $C_1 = C_0 = \mathbb{Z}$, $\partial_1(x) = 6x$이고 나머지가 영가군인 사슬 복합체이면 $H_1(C \otimes_{\mathbb{Z}} \mathbb{Z}_4)$는?]
$H_1(C)$는 영가군이고 $H_0(C) \cong \mathbb{Z}_6$입니다. (2)의 (iv)에 의해 $H_1(C \otimes_{\mathbb{Z}} \mathbb{Z}_4) \cong \operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}_6, \mathbb{Z}_4) \cong \mathbb{Z}_2$입니다. 직접 계산해도 $\mathbb{Z}_4$에서 $6x = 0$인 원소는 $[0]$과 $[2]$입니다.
:::

:::check[증명에서 $C_p$의 기저를 쓰지 않고 완전열을 얻을 수 있었던 것은 어느 가군의 어떤 성질 때문인가?]
$B_{p-1}$이 평탄하기 때문입니다. $B_{p-1}$은 꼬임 없는 가군 $C_{p-1}$의 부분가군이어서 꼬임 없고, 유클리드 정역 위에서는 꼬임 없는 가군이 평탄합니다. 짧은 완전열의 오른쪽 끝이 평탄하면 텐서곱한 열도 짧은 완전열입니다.
:::
