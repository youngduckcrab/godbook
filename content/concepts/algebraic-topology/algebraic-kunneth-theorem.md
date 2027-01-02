---
title: 대수적 퀴네트 정리
title_en: Algebraic Künneth Theorem
aliases: [퀴네트 정리, 퀴네트 완전열, 사슬 복합체의 퀴네트 공식, 체 위의 퀴네트 공식, Künneth theorem, Kunneth formula, algebraic Künneth formula, Künneth short exact sequence]
kind: theorem
field: algebraic-topology
msc: ["55U25", "18G35"]
level: grad
summary: "유클리드 정역 위의 음이 아닌 두 사슬 복합체 가운데 첫째의 가군이 모두 꼬임 없으면, 텐서곱의 호몰로지는 호몰로지의 텐서곱과 한 차수 낮은 Tor₁ 로 이루어진 짧은 완전열에 들어간다. 완전열과 자연성, 두 가지 갈라짐의 조건을 증명하고, 체 위에서는 호몰로지의 텐서곱만 남는다는 것과 두 사슬 사상이 호몰로지 동형이면 텐서곱도 그렇다는 것을 얻는다."
requires: [euclidean-domain, euclidean-domain-is-a-pid, field, generated-submodule, first-isomorphism-theorem-for-modules, direct-sum-of-modules, finitely-generated-module-is-quotient-of-free, submodules-of-free-module-over-euclidean-domain, torsion-submodule, exact-sequence-of-modules, split-exact-sequence, five-lemma, tensor-product-of-module-homomorphisms, tensor-product-of-free-modules, right-exactness-of-tensor-product, flat-module, flat-modules-over-special-rings, flatness-in-exact-sequences, first-tor-module, tor-of-cyclic-modules, chain-complex, chain-map-and-induced-map, short-exact-sequence-of-chain-complexes, long-exact-homology-sequence, dimension-over-a-field, universal-coefficients-for-torsion-free-complexes, tensor-product-of-chain-complexes]
proof: full
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "25절, Theorem 25.2 와 Corollary 25.3, p. 68; Theorem 25.15, p. 71"
    checked: original
    note: "Theorem 25.2 는 주 아이디얼 정역 R 위의 두 사슬 복합체 C, D 에서 모든 C_n 이 자유 가군이면 (1)의 완전열이 있고 자연스럽다는 것이다. 증명은 보편 계수 정리의 증명과 똑같다고 적고 독자에게 맡긴다. 이 항목은 유클리드 정역 위의 음이 아닌 사슬 복합체에서 C_n 이 꼬임 없다고만 가정하고, 순환 가군과 경계 가군을 경계 사상이 0 인 사슬 복합체로 보아 긴 완전열에서 얻는다. Theorem 25.2 의 진술에는 갈라진다는 말이 없고, 두 공간의 곱에 대한 Theorem 25.15(p. 71)는 갈라지지만 자연스럽지는 않다고 적는다. (4)는 갈라지게 하는 두 가지 가정을 밝힌다. Corollary 25.3 은 두 사슬 복합체가 R 로 가는 호몰로지 동형을 가지면 텐서곱도 그렇다는 것으로, (5)에서 C′ 과 E′ 이 차수 0 에 R 하나만 있는 경우에 해당한다."
  - ref: rubio-sergeraert-constructive-homological-algebra
    loc: "8.2절, 단체집합의 곱의 호몰로지를 구하는 공식, p. 118"
    checked: original
    note: "출처는 정수 계수에서 두 공간의 곱의 호몰로지를 텐서곱의 직합과 첫째 꼬임곱의 직합을 더한 것으로 적고 다른 책을 인용하며, 이 직합 분해가 표준적(canonical)이지 않다고 덧붙인다. 증명은 적지 않는다. 오른쪽의 첨자는 (1)의 (iii)과 같다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "8.5 절, Theorem 8.5.2, p.179"
    checked: original
    note: "자유 아벨군의 사슬 복합체 둘에서 (1)의 완전열을 적고 증명은 다른 책을 가리킨다. 자연스러우며 갈라지지만 갈라짐은 자연스럽지 않다고 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$D$가 [[euclidean-domain|유클리드 정역]]이고 $C$와 $E$가 [[tensor-product-of-chain-complexes|사슬 복합체의 텐서곱]]의 뜻에서 음이 아닌 $D$-가군의 사슬 복합체이며 $n \ge 0$이 정수라 하자. **모든 $C_p$가 [[torsion-submodule|꼬임 없는 가군]]이라고 가정한다.** $E$에는 이런 가정을 하지 않는다. $C \otimes_D E$, 사슬 사상의 텐서곱 $f \otimes g$, 준동형 $\kappa_{p,q} : H_p(C) \otimes_D H_q(E) \to H_{p+q}(C \otimes_D E)$는 그 항목의 것이다. [[chain-complex|호몰로지 가군]] $H_p(C)$, [[chain-map-and-induced-map|유도 사상]] $H_p(f)$, [[direct-sum-of-modules|직합]], [[exact-sequence-of-modules|짧은 완전열]], [[split-exact-sequence|갈라진다]]는 말, [[generated-submodule|유한생성]]은 각 항목의 것이고, 평탄 표시, $\operatorname{Tor}_\varepsilon(N)$, $\operatorname{Tor}_1^D$, $c_\varepsilon$은 [[first-tor-module|첫째 꼬임곱 Tor₁]]의 것이다.

**기호.** $C$에 대한 $j_p$, $k_p$, $\rho_p$, $\partial'_p$와 $H_p(C)$의 평탄 표시 $\varepsilon_p : 0 \to B_p(C) \to Z_p(C) \to H_p(C) \to 0$은 [[universal-coefficients-for-torsion-free-complexes|꼬임 없는 사슬 복합체의 보편 계수 정리]]의 것이다. $E$에 대한 포함 함수 $B_q(E) \to Z_q(E)$, $Z_q(E) \to E_q$와 표준 준동형 $Z_q(E) \to H_q(E)$를 $j^E_q$, $k^E_q$, $\rho^E_q$로 쓴다. $v \in (C \otimes_D E)_n$의 $p$번째 성분을 $v_p \in C_p \otimes_D E_{n-p}$로 쓴다.

1. (퀴네트 완전열)
   - (i) 성분을 $\kappa_{p,n-p}$로 보내어 더한 준동형을
     $$
     \begin{aligned}
     \lambda_n :\ &\bigoplus_{p=0}^{n} H_p(C) \otimes_D H_{n-p}(E) \\
     &\to H_n(C \otimes_D E)
     \end{aligned}
     $$
     이라 하자.
   - (ii) $v \in Z_n(C \otimes_D E)$이고 $0 \le p \le n - 1$, $q = n - 1 - p$이면, $(i \otimes k^E_q)(u_p) = (\partial'_{p+1} \otimes i)(v_{p+1})$인 $u_p \in B_p(C) \otimes_D Z_q(E)$가 정확히 하나 있고 $(i \otimes \rho^E_q)(u_p) \in \operatorname{Tor}_{\varepsilon_p}(H_q(E))$이다. 여기서 $i$는 각각 $B_p(C)$, $E_q$, $B_p(C)$의 항등함수이다. $v$의 호몰로지류를 $p$번째 성분이 이 값인 원소로 보내는 준동형
     $$
     \begin{aligned}
     \mu_n :\ &H_n(C \otimes_D E) \\
     &\to \bigoplus_{p=0}^{n-1} \operatorname{Tor}_{\varepsilon_p}(H_{n-1-p}(E))
     \end{aligned}
     $$
     이 정확히 하나 있다.
   - (iii) $\mu_n$의 $p$번째 성분에 $(c_{\varepsilon_p})^{-1}$을 합성하여 얻는 준동형을 $\tau_n$이라 하면
     $$
     \begin{aligned}
     0 &\to \bigoplus_{p=0}^{n} H_p(C) \otimes_D H_{n-p}(E) \\
     &\xrightarrow{\lambda_n} H_n(C \otimes_D E) \\
     &\xrightarrow{\tau_n} \bigoplus_{p=0}^{n-1} \operatorname{Tor}_1^D\bigl(H_p(C), \\
     &\qquad\qquad\quad H_{n-1-p}(E)\bigr) \to 0
     \end{aligned}
     $$
     은 짧은 완전열이다. $n = 0$이면 마지막 직합은 빈 직합이므로 $\lambda_0 : H_0(C) \otimes_D H_0(E) \to H_0(C \otimes_D E)$는 동형사상이다.
2. (자연성) $C'$과 $E'$도 음이 아닌 $D$-가군의 사슬 복합체이고 모든 $C'_p$가 꼬임 없으며 $f : C \to C'$, $g : E \to E'$이 사슬 사상이라 하자. $C$, $E$의 것을 $\lambda_n$, $\tau_n$, $C'$, $E'$의 것을 $\lambda'_n$, $\tau'_n$으로 쓰고, 성분마다 $H_p(f) \otimes H_{n-p}(g)$인 준동형을 $S_n$, 성분마다 $\operatorname{Tor}_1^D(H_p(f), H_{n-1-p}(g))$인 준동형을 $T_n$이라 하면
   $$
   \begin{aligned}
   H_n(f \otimes g) \circ \lambda_n &= \lambda'_n \circ S_n, \\
   \tau'_n \circ H_n(f \otimes g) &= T_n \circ \tau_n
   \end{aligned}
   $$
   이다.
3. (호몰로지의 텐서곱만 남는 경우)
   - (i) $0 \le p \le n - 1$인 모든 $p$에서 $H_p(C)$가 꼬임 없거나, $0 \le q \le n - 1$인 모든 $q$에서 $H_q(E)$가 꼬임 없으면 $\lambda_n$은 동형사상이다.
   - (ii) $D$가 [[field|체]] $F$이면, 음이 아닌 모든 사슬 복합체 $C$, $E$와 모든 $n$에서 $\lambda_n$은 동형사상이다. 이때 $0 \le p \le n$인 모든 $p$에서 $H_p(C)$와 $H_p(E)$가 [[dimension-over-a-field|유한차원]]이면
     $$
     \begin{aligned}
     &\dim_F H_n(C \otimes_F E) \\
     &\quad = \sum_{p=0}^{n} \bigl(\dim_F H_p(C) \\
     &\qquad\qquad \cdot \dim_F H_{n-p}(E)\bigr)
     \end{aligned}
     $$
     이다.
4. (갈라짐)
   - (i) 모든 $p \ge 0$에서 $r_p \circ k_p$가 항등함수인 준동형 $r_p : C_p \to Z_p(C)$가, 모든 $q \ge 0$에서 $s_q \circ k^E_q$가 항등함수인 준동형 $s_q : E_q \to Z_q(E)$가 주어지면 (1)의 짧은 완전열은 갈라진다.
   - (ii) $0 \le p \le n - 1$인 모든 $p$에서 $H_p(C)$와 $H_p(E)$가 유한생성이면, $C_p$와 $E_p$가 유한생성이 아니어도 (1)의 짧은 완전열은 갈라진다.

   이 두 경우에는 $H_n(C \otimes_D E)$가 (1)의 (iii)의 양쪽 끝의 두 직합을 더한 것과 동형이다.
5. (호몰로지 동형의 텐서곱) (2)에서 $0 \le p \le n$인 모든 $p$에 대해 $H_p(f)$와 $H_p(g)$가 동형사상이면 $H_n(f \otimes g)$는 동형사상이다.
6. (보편 계수 정리와의 관계) $N$이 $D$-가군이고 $E = N_{(0)}$이라 하자. $H_0(E)$를 $N$으로, 사슬 복합체의 텐서곱의 (5)의 (i)로 $C \otimes_D E$를 $C \otimes_D N$으로 보고 영가군인 성분을 버리면, $\lambda_n$과 $\tau_n$은 꼬임 없는 사슬 복합체의 보편 계수 정리의 (2)에서 $p = n$으로 둔 $\lambda$와 $\tau$이다.
:::

:::english
Let $D$ be a Euclidean domain, let $C$ and $E$ be nonnegative chain complexes of $D$-modules in the sense of the tensor product of chain complexes, and let $n \ge 0$ be an integer. **Assume that every $C_p$ is torsion-free.** No such assumption is made on $E$. The complex $C \otimes_D E$, the tensor product $f \otimes g$ of chain maps and the homomorphisms $\kappa_{p,q} : H_p(C) \otimes_D H_q(E) \to H_{p+q}(C \otimes_D E)$ are those of that entry. Homology modules $H_p(C)$, induced maps $H_p(f)$, direct sums, short exact sequences, splitting and finite generation are those of the corresponding entries, and flat presentations, $\operatorname{Tor}_\varepsilon(N)$, $\operatorname{Tor}_1^D$ and $c_\varepsilon$ are those of the first torsion product.

**Notation.** The maps $j_p$, $k_p$, $\rho_p$, $\partial'_p$ for $C$ and the flat presentation $\varepsilon_p : 0 \to B_p(C) \to Z_p(C) \to H_p(C) \to 0$ of $H_p(C)$ are those of universal coefficients for torsion-free chain complexes. For $E$ we write $j^E_q$, $k^E_q$, $\rho^E_q$ for the inclusions $B_q(E) \to Z_q(E)$, $Z_q(E) \to E_q$ and the canonical homomorphism $Z_q(E) \to H_q(E)$. The $p$-th component of $v \in (C \otimes_D E)_n$ is written $v_p \in C_p \otimes_D E_{n-p}$.

1. (Künneth sequence)
   - (i) Let
     $$
     \begin{aligned}
     \lambda_n :\ &\bigoplus_{p=0}^{n} H_p(C) \otimes_D H_{n-p}(E) \\
     &\to H_n(C \otimes_D E)
     \end{aligned}
     $$
     be the homomorphism that applies $\kappa_{p,n-p}$ to the components and adds.
   - (ii) If $v \in Z_n(C \otimes_D E)$, $0 \le p \le n - 1$ and $q = n - 1 - p$, there is exactly one $u_p \in B_p(C) \otimes_D Z_q(E)$ with $(i \otimes k^E_q)(u_p) = (\partial'_{p+1} \otimes i)(v_{p+1})$, and $(i \otimes \rho^E_q)(u_p) \in \operatorname{Tor}_{\varepsilon_p}(H_q(E))$. Here $i$ is the identity function of $B_p(C)$, $E_q$ and $B_p(C)$ respectively. There is exactly one homomorphism
     $$
     \begin{aligned}
     \mu_n :\ &H_n(C \otimes_D E) \\
     &\to \bigoplus_{p=0}^{n-1} \operatorname{Tor}_{\varepsilon_p}(H_{n-1-p}(E))
     \end{aligned}
     $$
     sending the homology class of $v$ to the element whose $p$-th component is this value.
   - (iii) Let $\tau_n$ be the homomorphism obtained by composing the $p$-th component of $\mu_n$ with $(c_{\varepsilon_p})^{-1}$. Then
     $$
     \begin{aligned}
     0 &\to \bigoplus_{p=0}^{n} H_p(C) \otimes_D H_{n-p}(E) \\
     &\xrightarrow{\lambda_n} H_n(C \otimes_D E) \\
     &\xrightarrow{\tau_n} \bigoplus_{p=0}^{n-1} \operatorname{Tor}_1^D\bigl(H_p(C), \\
     &\qquad\qquad\quad H_{n-1-p}(E)\bigr) \to 0
     \end{aligned}
     $$
     is a short exact sequence. For $n = 0$ the last direct sum is empty, so $\lambda_0 : H_0(C) \otimes_D H_0(E) \to H_0(C \otimes_D E)$ is an isomorphism.
2. (Naturality) Let $C'$ and $E'$ also be nonnegative chain complexes of $D$-modules with every $C'_p$ torsion-free, and let $f : C \to C'$, $g : E \to E'$ be chain maps. Write $\lambda_n$, $\tau_n$ for the maps of $C$, $E$ and $\lambda'_n$, $\tau'_n$ for those of $C'$, $E'$, let $S_n$ be the homomorphism that is $H_p(f) \otimes H_{n-p}(g)$ on components and $T_n$ the one that is $\operatorname{Tor}_1^D(H_p(f), H_{n-1-p}(g))$ on components. Then
   $$
   \begin{aligned}
   H_n(f \otimes g) \circ \lambda_n &= \lambda'_n \circ S_n, \\
   \tau'_n \circ H_n(f \otimes g) &= T_n \circ \tau_n.
   \end{aligned}
   $$
3. (When only the tensor product of homology remains)
   - (i) If $H_p(C)$ is torsion-free for all $0 \le p \le n - 1$, or $H_q(E)$ is torsion-free for all $0 \le q \le n - 1$, then $\lambda_n$ is an isomorphism.
   - (ii) If $D$ is a field $F$, then $\lambda_n$ is an isomorphism for all nonnegative chain complexes $C$, $E$ and all $n$. If moreover $H_p(C)$ and $H_p(E)$ are finite-dimensional for all $0 \le p \le n$, then
     $$
     \begin{aligned}
     &\dim_F H_n(C \otimes_F E) \\
     &\quad = \sum_{p=0}^{n} \bigl(\dim_F H_p(C) \\
     &\qquad\qquad \cdot \dim_F H_{n-p}(E)\bigr).
     \end{aligned}
     $$
4. (Splitting)
   - (i) If homomorphisms $r_p : C_p \to Z_p(C)$ with $r_p \circ k_p$ the identity are given for all $p \ge 0$, and homomorphisms $s_q : E_q \to Z_q(E)$ with $s_q \circ k^E_q$ the identity for all $q \ge 0$, then the short exact sequence of (1) splits.
   - (ii) If $H_p(C)$ and $H_p(E)$ are finitely generated for all $0 \le p \le n - 1$, then the short exact sequence of (1) splits, even if $C_p$ and $E_p$ are not finitely generated.

   In these two cases $H_n(C \otimes_D E)$ is isomorphic to the direct sum of the two direct sums at the ends of the sequence in (1)(iii).
5. (Tensor product of homology isomorphisms) In (2), if $H_p(f)$ and $H_p(g)$ are isomorphisms for all $0 \le p \le n$, then $H_n(f \otimes g)$ is an isomorphism.
6. (Relation to universal coefficients) Let $N$ be a $D$-module and $E = N_{(0)}$. If $H_0(E)$ is regarded as $N$, $C \otimes_D E$ is regarded as $C \otimes_D N$ by item (5)(i) of the tensor product of chain complexes, and zero components are dropped, then $\lambda_n$ and $\tau_n$ are the $\lambda$ and $\tau$ of item (2) of universal coefficients for torsion-free chain complexes with $p = n$.
:::

## 직관

순환 둘을 텐서곱하면 순환입니다. 그래서 $C$의 호몰로지류와 $E$의 호몰로지류의 짝마다 $C \otimes_D E$의 호몰로지류가 하나 나옵니다. 그것이 전부일까요? 체 위에서는 전부이고, 정수 위에서는 아닐 수 있습니다.

$C$에 $\partial x = 4b$인 사슬 $x$와 순환 $b$가 있고 $E$에 $\partial y = 6c$인 사슬 $y$와 순환 $c$가 있다고 합시다. $x \otimes c$의 경계는 $4\,b \otimes c$이고 $b \otimes y$의 경계는 $b$의 차수가 짝수일 때 $6\,b \otimes c$입니다. 그러면 $3\,x \otimes c - 2\,b \otimes y$의 경계는 $0$입니다. $x$도 $y$도 순환이 아닌데 둘을 섞으니 순환이 생겼습니다. 이 새 순환의 차수는 $b$와 $c$의 차수의 합보다 하나 큽니다. 두 호몰로지가 함께 갖는 꼬임이 한 차수 위에서 순환을 만드는 것이고, 그것을 세는 것이 $\operatorname{Tor}_1^D(H_p(C), H_q(E))$, $p + q = n - 1$입니다.

증명은 $C$를 경계 사상이 $0$인 두 조각, 순환 가군과 경계 가군으로 나눕니다. 경계 사상이 $0$이고 평탄한 조각과의 텐서곱에서는 호몰로지가 $E$의 호몰로지를 텐서곱한 것으로 바로 계산됩니다. 두 조각을 잇는 연결 준동형은 $B_p(C)$에서 $Z_p(C)$로의 포함 함수에 $H_q(E)$를 텐서곱한 것입니다. 그 여핵이 텐서곱 쪽이고 핵이 Tor₁ 쪽입니다.

갈라짐의 (4)의 (ii)는 큰 사슬 복합체를 직접 나누지 않습니다. 호몰로지가 같은 작은 사슬 복합체를 유한 번 골라 만들고, 거기서 나눈 것을 자연성으로 옮깁니다.

## 증명

:::idea
경계 사상이 $0$인 사슬 복합체 $Z$와 $B'$을 $Z_p = Z_p(C)$, $B'_p = B_{p-1}(C)$로 두면 $0 \to Z \to C \to B' \to 0$은 사슬 복합체의 짧은 완전열이다. $B'$이 평탄하므로 $E$를 텐서곱해도 짧은 완전열이고, 그 긴 완전열의 연결 준동형이 $j_p \otimes i_{H_q(E)}$들의 직합임을 확인하면 여핵과 핵에서 (1)이 나온다.
:::

:::hint
$P$의 경계 사상이 $0$이고 모든 $P_m$이 평탄하면 $H_n(P \otimes_D E)$는 무엇인가? $0 \to B_q(E) \to Z_q(E) \to H_q(E) \to 0$에 $P_m$을 텐서곱해 본다.
:::

:::hint
(4)의 (ii)에서는 $0 \to K_p \to F_p \to H_p(C) \to 0$을 유한한 기저가 있는 표시로 잡고 $\hat{C}_p = F_p \oplus K_{p-1}$, $\partial(x, y) = (y, 0)$인 사슬 복합체를 만든다.
:::

:::proof
$H_q = H_q(E)$로 줄여 쓰고, 어느 가군의 항등함수인지 분명할 때는 $i$로 쓴다. 꼬임 없는 사슬 복합체의 보편 계수 정리의 (2)의 (i)에 의해 모든 $Z_p(C)$와 $B_p(C)$는 평탄하고 $\operatorname{Tor}_{\varepsilon_p}(N) = \operatorname{Ker}(j_p \otimes i_N)$이다.

**경계 사상이 영인 경우.** $P$가 경계 사상이 모두 $0$이고 모든 $P_m$이 평탄한 음이 아닌 사슬 복합체라 하자. $P \otimes_D E$의 경계 사상은 $m$번째 성분을 $m$번째 성분으로 $(-1)^m\,i \otimes \partial^E_q$($q = n - m$)로 보낸다. $0 \to Z_q(E) \to E_q \to E_{q-1}$은 $E_q$에서 완전하고 $P_m$이 평탄하므로, [[flat-module|평탄 가군]]의 (1)의 (ii)에 의해 $i \otimes k^E_q$는 단사이고
$$
\operatorname{Ker}(i \otimes \partial^E_q) = \operatorname{Ran}(i \otimes k^E_q)
$$
이다. 또 $\partial^E_{q+1}$은 $E_{q+1}$에서 $B_q(E)$로의 전사와 $k^E_q \circ j^E_q$의 합성이므로 $\operatorname{Ran}(i \otimes \partial^E_{q+1}) = (i \otimes k^E_q)(\operatorname{Ran}(i \otimes j^E_q))$이다. [[right-exactness-of-tensor-product|텐서곱의 오른쪽 완전성]]의 (1)에 의해 $i \otimes \rho^E_q : P_m \otimes_D Z_q(E) \to P_m \otimes_D H_q$는 전사이고 핵이 $\operatorname{Ran}(i \otimes j^E_q)$이다. 그러므로 [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]와 가군의 유한 직합의 (6), (8)에 의해, 순환 $v$의 성분을 $v_m = (i \otimes k^E_{n-m})(t_m)$으로 쓸 때 $v$의 호몰로지류를 $m$번째 성분이 $(i \otimes \rho^E_{n-m})(t_m)$인 원소로 보내는 함수
$$
\begin{aligned}
\phi_P :\ &H_n(P \otimes_D E) \\
&\to \bigoplus_{m=0}^{n} P_m \otimes_D H_{n-m}
\end{aligned}
$$
은 동형사상이다. 그 역함수는 $x \in P_m$, $w \in Z_{n-m}(E)$에서 $m$번째 성분 $x \otimes \rho^E_{n-m}(w)$를 $x \otimes w$의 호몰로지류로 보낸다.

**(1)** 경계 사상이 모두 $0$인 음이 아닌 사슬 복합체 $Z$와 $B'$을 $Z_p = Z_p(C)$, $B'_p = B_{p-1}(C)$로 정하자($B'_0 = B_{-1}(C)$는 영가군이다). $k_p$들은 사슬 사상 $k : Z \to C$이고, $\partial'_{p-1} \circ \partial_p$가 영 준동형이므로 $\partial'_p$들은 사슬 사상 $\partial' : C \to B'$이다. $0 \to Z \to C \to B' \to 0$은 [[short-exact-sequence-of-chain-complexes|사슬 복합체의 짧은 완전열]]이다. 모든 $B'_p$가 평탄하므로 사슬 복합체의 텐서곱의 (8)에 의해
$$
\begin{aligned}
0 &\to Z \otimes_D E \xrightarrow{k \otimes i_E} C \otimes_D E \\
&\xrightarrow{\partial' \otimes i_E} B' \otimes_D E \to 0
\end{aligned}
$$
도 짧은 완전열이다. 그 연결 준동형을 $\delta_n : H_n(B' \otimes_D E) \to H_{n-1}(Z \otimes_D E)$이라 하자.

$b \in B'_{p+1} = B_p(C)$, $w \in Z_q(E)$, $p + q = n - 1$이라 하고 $\partial'_{p+1}(x) = b$인 $x \in C_{p+1}$을 잡자. $(\partial' \otimes i_E)(x \otimes w) = b \otimes w$이고 $\partial(x \otimes w) = \partial x \otimes w = (k \otimes i_E)(j_p(b) \otimes w)$이므로, [[long-exact-homology-sequence|호몰로지의 긴 완전열]]의 (1)의 (iii)에 의해 $\delta_n$은 $b \otimes w$의 호몰로지류를 $j_p(b) \otimes w$의 호몰로지류로 보낸다. $\phi_{B'}$과 $\phi_Z$로 옮기면 $\delta_n$은 $B_p(C) \otimes_D H_q$의 성분을 $Z_p(C) \otimes_D H_q$의 성분으로 $j_p \otimes i$로 보내는 준동형이다. 곧
$$
\phi_Z \circ \delta_n \circ \phi_{B'}^{-1} = \bigoplus_{p=0}^{n-1} (j_p \otimes i_{H_{n-1-p}})
$$
이다($\phi_{B'}$의 공역에서 영가군인 $m = 0$ 성분은 버리고 $m = p + 1$로 번호를 바꾸었다). 이것을 (나)라 하자.

(ii) $v \in Z_n(C \otimes_D E)$이면 $(\partial' \otimes i_E)(v)$는 $B' \otimes_D E$의 순환이고, 그 $p + 1$번째 성분은 $(\partial'_{p+1} \otimes i)(v_{p+1})$이다. 위에서 $P = B'$, $m = p + 1$로 본 것에 의해 $u_p$가 정확히 하나 있고, $\phi_{B'}$은 $(\partial' \otimes i_E)(v)$의 호몰로지류를 $p$번째 성분이 $(i \otimes \rho^E_q)(u_p)$인 원소로 보낸다. [[long-exact-homology-sequence|호몰로지의 긴 완전열]]의 (3)에 의해 $\operatorname{Ran} H_n(\partial' \otimes i_E) = \operatorname{Ker} \delta_n$이고, (나)에 의해 $\phi_{B'}(\operatorname{Ker} \delta_n)$은 $\operatorname{Ker}(j_p \otimes i) = \operatorname{Tor}_{\varepsilon_p}(H_{n-1-p})$들의 직합이다. 따라서 $\mu_n = \phi_{B'} \circ H_n(\partial' \otimes i_E)$는 진술의 공역 위로 가는 전사 준동형이다.

(iii) 긴 완전열의 (2)에 의해 $\operatorname{Ker} \mu_n = \operatorname{Ker} H_n(\partial' \otimes i_E) = \operatorname{Ran} H_n(k \otimes i_E)$이고, (4)에 의해 $\operatorname{Ker} H_n(k \otimes i_E) = \operatorname{Ran} \delta_{n+1}$이다. $\psi = H_n(k \otimes i_E) \circ \phi_Z^{-1}$로 두자. $n + 1$에 대한 (나)에 의해 $\operatorname{Ker} \psi$는 $0 \le p \le n$에서 $\operatorname{Ran}(j_p \otimes i_{H_{n-p}})$들의 직합이다. 텐서곱의 오른쪽 완전성의 (1)에 의해 이것은 성분마다 $\rho_p \otimes i$인 전사 준동형
$$
\begin{aligned}
\rho :\ &\bigoplus_{p=0}^{n} Z_p(C) \otimes_D H_{n-p} \\
&\to \bigoplus_{p=0}^{n} H_p(C) \otimes_D H_{n-p}
\end{aligned}
$$
의 핵과 같다. $z \in Z_p(C)$, $w \in Z_{n-p}(E)$이면 $\psi$는 $z \otimes \rho^E_{n-p}(w)$를 $C \otimes_D E$에서의 $z \otimes w$의 호몰로지류로 보내므로 $\psi = \lambda_n \circ \rho$이다. $\rho$가 전사이고 $\operatorname{Ker} \psi = \operatorname{Ker} \rho$이므로 $\lambda_n$은 단사이고, $\operatorname{Ran} \lambda_n = \operatorname{Ran} \psi = \operatorname{Ker} \mu_n$이다. 따라서 $\lambda_n$과 $\mu_n$의 열은 짧은 완전열이다. 첫째 꼬임곱 Tor₁의 (3)의 (vi)에 의해 $c_{\varepsilon_p}$들은 동형사상이므로 $\mu_n$을 $\tau_n$으로 바꾸어도 그렇다.

**(2)** 첫째 식은 사슬 복합체의 텐서곱의 (6)의 (i)이다. 둘째 식을 보자. $f_p$를 제한한 준동형을 $f_B : B_p(C) \to B_p(C')$, $f_Z : Z_p(C) \to Z_p(C')$, $g_q$를 제한한 준동형을 $g_Z : Z_q(E) \to Z_q(E')$이라 하자. $v$와 $u_p$가 (1)의 (ii)의 것이면, $f$가 $\partial'$과, $g$가 포함 함수와 바꾸어지므로 순환 $(f \otimes g)(v)$에 대한 (1)의 (ii)의 원소는 $(f_B \otimes g_Z)(u_p)$이다. 따라서 $t = (i \otimes \rho^E_q)(u_p)$로 두면 $(f \otimes g)(v)$의 호몰로지류의 $\mu'_n$의 값의 $p$번째 성분은 $(f_B \otimes H_q(g))(t)$이다. $C'$에 대한 평탄 표시를 $\varepsilon'_p$이라 하고 $\psi = H_q(g)$로 쓰자. $f_Z$는 $H_p(f)$의 올림이고 $j'_p \circ f_B = f_Z \circ j_p$이므로, 첫째 꼬임곱 Tor₁의 (3)의 (ii)에 의해 이 값은 $\operatorname{Tor}_{\varepsilon_p}(\psi)(t)$를 $H_p(f)$가 주는 준동형 $\operatorname{Tor}_{\varepsilon_p}(H_q(E')) \to \operatorname{Tor}_{\varepsilon'_p}(H_q(E'))$으로 보낸 것이다. 같은 항목의 (4)의 (iv)의 두 식과 (i)에 의해 이것은 $c_{\varepsilon'_p}\bigl(\operatorname{Tor}_1^D(H_p(f), \psi)(c_{\varepsilon_p}^{-1}(t))\bigr)$이다. 성분마다 $(c_{\varepsilon'_p})^{-1}$을 쓰면 둘째 식이다.

**(3)** (i) [[flat-modules-over-special-rings|주 아이디얼 정역 위의 평탄 가군]]의 (4)에 의해 꼬임 없는 가군은 평탄하다($D$는 [[euclidean-domain-is-a-pid|유클리드 정역은 주 아이디얼 정역]]의 (3)에 의해 주 아이디얼 정역이다). $N$이 평탄하면 단사 $j_p$에 대하여 $j_p \otimes i_N$은 단사이고, $H_p(C)$가 평탄하면 [[flatness-in-exact-sequences|완전열과 평탄성]]의 (1)의 (i)에 의해 모든 $N$에서 $j_p \otimes i_N$은 단사이다. 따라서 두 경우 모두 $\mu_n$의 공역이 영가군이고 $\lambda_n$은 단사이고 전사이다.

(ii) 체는 유클리드 정역의 (4)에 의해 유클리드 정역이고, 꼬임 부분가군의 (6)의 (iv)에 의해 체 위의 모든 가군은 꼬임 없다. 그러므로 가정이 늘 성립하고 (i)을 쓸 수 있다. $V$와 $W$에 길이가 $k$, $l$인 기저가 있으면 [[tensor-product-of-free-modules|자유 가군의 텐서곱]]의 (2)에 의해 $V \otimes_F W$에 길이가 $kl$인 기저가 있으므로 차원의 식이 나온다.

**(4)** (i) $x \in C_p$이면 $\partial x \in B_{p-1}(C)$이므로 $p \ge 1$에서 $\rho_{p-1}(r_{p-1}(\partial x)) = \rho_{p-1}(\partial x) = 0$이다. 따라서 $H_p(C)$들을 경계 사상이 $0$인 사슬 복합체 $H(C)$로 보면 $\rho_p \circ r_p$들은 사슬 사상 $a : C \to H(C)$이다. 같은 까닭으로 $\rho^E_q \circ s_q$들은 사슬 사상 $a' : E \to H(E)$이다. $H(C) \otimes_D H(E)$의 경계 사상도 $0$이므로 $a \otimes a'$은 준동형
$$
\begin{aligned}
\lambda' :\ &H_n(C \otimes_D E) \\
&\to \bigoplus_{p=0}^{n} H_p(C) \otimes_D H_{n-p}
\end{aligned}
$$
를 유도하고, $z \in Z_p(C)$, $w \in Z_{n-p}(E)$일 때 $z \otimes w$의 호몰로지류를 $\rho_p(z) \otimes \rho^E_{n-p}(w)$로 보낸다. 곧 $\lambda' \circ \lambda_n$은 항등함수이고, 갈라지는 짧은 완전열의 (1)의 (ii)에 의해 갈라진다.

(ii) $0 \le p \le n - 1$마다 [[finitely-generated-module-is-quotient-of-free|유한생성 가군은 Rⁿ의 몫]]의 (2)로 $m_p \ge 0$과 전사 준동형 $\pi_p : F_p \to H_p(C)$, $F_p = D^{m_p}$를 잡고 $K_p = \operatorname{Ker} \pi_p$라 하자. [[submodules-of-free-module-over-euclidean-domain|유클리드 정역 위 자유 가군의 부분가군]]의 (2)에 의해 $K_p$에는 길이가 유한한 기저가 있다. 다른 정수 $p$에서는 $F_p$와 $K_p$를 영가군으로 둔다. $\hat{C}_p = F_p \oplus K_{p-1}$, $\partial(x, y) = (y, 0)$으로 두면($y \in K_{p-1} \subseteq F_{p-1}$) $\partial\partial = 0$이므로 $\hat{C}$은 음이 아닌 사슬 복합체이고, 모든 $\hat{C}_p$는 꼬임 부분가군의 (4), (5), (6)의 (ii)에 의해 꼬임 없다. $Z_p(\hat{C}) = F_p \oplus \{0\}$, $B_p(\hat{C}) = K_p \oplus \{0\}$이다.

$F_p$의 기저의 원소 $e$마다 $\rho_p(h_p(e)) = \pi_p(e)$가 되도록 $h_p(e) \in Z_p(C)$를 골라 준동형 $h_p : F_p \to Z_p(C)$를 정한다. $y \in K_p$이면 $\rho_p(h_p(y)) = 0$이므로 $h_p(y) \in B_p(C)$이다. $K_p$의 기저의 원소 $y$마다 $\partial(g_p(y)) = h_p(y)$가 되도록 $g_p(y) \in C_{p+1}$을 골라 준동형 $g_p : K_p \to C_{p+1}$을 정한다. $F_p$나 $K_p$가 영가군인 자리에서는 영 준동형으로 둔다. $f_p(x, y) = h_p(x) + g_{p-1}(y)$로 두면
$$
\begin{aligned}
\partial f_p(x, y) &= \partial g_{p-1}(y) = h_{p-1}(y) \\
&= f_{p-1}(y, 0)
\end{aligned}
$$
이므로 $f : \hat{C} \to C$는 사슬 사상이다. $0 \le p \le n - 1$이면 $H_p(f)$는 $(x, 0)$의 호몰로지류를 $\pi_p(x)$로 보내고, $\pi_p$는 전사이고 핵이 $K_p$이므로 $H_p(f)$는 동형사상이다. 이 구성은 $C_p$가 꼬임 없다는 것을 쓰지 않으므로 $E$에서도 같은 방법으로 $\hat{E}$과 $g : \hat{E} \to E$를 만든다.

$\hat{C}_p$의 $(x, y)$를 $(x, 0)$으로 보내는 준동형은 $Z_p(\hat{C})$로 가고 $Z_p(\hat{C})$ 위에서 항등이다. $\hat{E}$도 같으므로 (i)에 의해 $\hat{C}$, $\hat{E}$의 짧은 완전열은 갈라진다. 그 $\tau_n$을 $\hat{\tau}_n$, 단면을 $\hat{s}$이라 하자. (2)의 $T_n$은 $0 \le p \le n - 1$인 $H_p(f)$와 $H_{n-1-p}(g)$만 쓰므로 첫째 꼬임곱 Tor₁의 (4)의 (i)에 의해 동형사상이다. $s = H_n(f \otimes g) \circ \hat{s} \circ T_n^{-1}$로 두면 (2)에 의해
$$
\begin{aligned}
\tau_n \circ s &= T_n \circ \hat{\tau}_n \circ \hat{s} \circ T_n^{-1} \\
&= T_n \circ T_n^{-1}
\end{aligned}
$$
이고 이것은 항등함수이다. 따라서 $s$는 단면이다.

마지막 문장은 갈라지는 짧은 완전열의 (1)이다.

**(5)** $S_n$은 [[tensor-product-of-module-homomorphisms|준동형의 텐서곱]]의 (5)의 (ii)에 의해, $T_n$은 첫째 꼬임곱 Tor₁의 (4)의 (i)에 의해 성분마다 동형사상이므로 동형사상이다. (2)와 [[five-lemma|다섯 보조정리]]의 (4)의 (iii)에 의해 $H_n(f \otimes g)$도 동형사상이다.

**(6)** $E = N_{(0)}$이면 $E_0 = Z_0(E) = N$이고 $B_0(E)$는 영가군이며 $q \ne 0$인 $E_q$와 $H_q$는 영가군이다. 따라서 (1)의 직합에서 남을 수 있는 성분은 $H_n(C) \otimes_D N$과 $\operatorname{Tor}_1^D(H_{n-1}(C), N)$뿐이다. $\lambda_n$은 $\rho_n(z) \otimes y$를 $z \otimes y$의 호몰로지류로 보내므로 보편 계수 정리의 $\lambda$이고, $v$의 $n$번째 성분을 $w \in C_n \otimes_D N$이라 하면 (1)의 (ii)의 $u_{n-1}$은 $(\partial'_n \otimes i_N)(w)$이므로 $\mu_n$은 보편 계수 정리의 $\mu$이다.
:::

## 예시와 반례

:::example[섞인 순환이 만드는 호몰로지]
자연수 $m$에 대하여 $C(m)$을 $C(m)_1 = C(m)_0 = \mathbb{Z}$, $\partial_1(x) = mx$이고 나머지가 영가군인 사슬 복합체라 합시다. $H_0(C(m)) \cong \mathbb{Z}_m$이고 나머지 호몰로지는 영가군입니다. $C(4) \otimes_{\mathbb{Z}} C(6)$에서 (1)과 [[tor-of-cyclic-modules|순환 가군과 유한생성 아벨군의 Tor₁]]의 (4)의 (i)은
$$
\begin{aligned}
H_0 &\cong \mathbb{Z}_4 \otimes_{\mathbb{Z}} \mathbb{Z}_6 \cong \mathbb{Z}_2, \\
H_1 &\cong \operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}_4, \mathbb{Z}_6) \cong \mathbb{Z}_2
\end{aligned}
$$
를 주고, 나머지 $H_n$은 영가군입니다.

$H_1$의 순환을 찾아봅시다. $C(4)$의 기저를 차수 $1$의 $x$와 차수 $0$의 $b$, $C(6)$의 기저를 $y$와 $c$라 하면 $\partial(x \otimes c) = 4\,b \otimes c$, $\partial(b \otimes y) = 6\,b \otimes c$이므로 차수 $1$의 순환은 $z = 3\,x \otimes c - 2\,b \otimes y$의 정수배입니다. 또
$$
\begin{aligned}
\partial(x \otimes y) &= 4\,b \otimes y - 6\,x \otimes c \\
&= -2z
\end{aligned}
$$
이므로 $z$의 호몰로지류의 위수는 $2$입니다. $H_1(C(4))$와 $H_1(C(6))$이 영가군이므로 이 류는 $\lambda_1$의 상에 있지 않습니다.
:::

:::example[같은 사슬 복합체를 정수, 유리수, 법 3의 계수로 보기]
$P$를 $P_0 = P_1 = P_2 = \mathbb{Z}$, $\partial_1 = 0$, $\partial_2(x) = 3x$이고 나머지가 영가군인 사슬 복합체라 합시다. $H_0(P) \cong \mathbb{Z}$, $H_1(P) \cong \mathbb{Z}_3$이고 나머지는 영가군입니다. $P \otimes_{\mathbb{Z}} P$의 호몰로지를 (1)로 구하면, $H_0 \cong \mathbb{Z}$, $H_1 \cong \mathbb{Z}_3 \oplus \mathbb{Z}_3$이고, $H_2$는 $H_1(P) \otimes_{\mathbb{Z}} H_1(P) \cong \mathbb{Z}_3$, $H_3$은 $\operatorname{Tor}_1^{\mathbb{Z}}(H_1(P), H_1(P)) \cong \mathbb{Z}_3$, $H_4$는 영가군입니다.

체 $F$ 위의 $P^F = P \otimes_{\mathbb{Z}} F$를 쓰면 $F = \mathbb{Q}$일 때 $H_q(P^F)$의 차원은 $q = 0, 1, 2$에서 $1, 0, 0$이고 $F = \mathbb{Z}_3$일 때 $1, 1, 1$입니다. (3)의 (ii)에 의해 $P^F \otimes_F P^F$의 호몰로지의 차원은 $F = \mathbb{Q}$이면 차수 $0$에서만 $1$이고, $F = \mathbb{Z}_3$이면 차수 $0, \dots, 4$에서 $1, 2, 3, 2, 1$입니다. 뒤의 것은 $(1 + X + X^2)^2$의 계수입니다.
:::

:::counterexample[첫째 사슬 복합체에 꼬임이 있을 때]
$\mathbb{Z}_2$를 $\mathbb{Z}$-가군으로 보고 $C = E = (\mathbb{Z}_2)_{(0)}$이라 합시다. $C \otimes_{\mathbb{Z}} E$는 차수 $0$에만 있으므로 $H_1(C \otimes_{\mathbb{Z}} E)$는 영가군입니다. 그러나 $\operatorname{Tor}_1^{\mathbb{Z}}(H_0(C), H_0(E)) \cong \mathbb{Z}_2$이므로 $n = 1$일 때 (1)과 같은 모양의 짧은 완전열은 없습니다. $C$ 대신 $H_0$이 같은 $C(2)$를 쓰면 가정이 성립하고, $H_1(C(2) \otimes_{\mathbb{Z}} E)$는 $\mathbb{Z}_2$에서 $2$를 곱하는 사상의 핵인 $\mathbb{Z}_2$입니다. $E$에는 꼬임이 있어도 됩니다.
:::

## 확인 질문

:::check[$C$와 $E$가 모두 꼬임 없고 $H_0(C) \cong D$, $H_0(E) \cong D$이며 $p \ge 1$에서 $H_p(C)$와 $H_p(E)$가 영가군이면 $C \otimes_D E$의 호몰로지는?]
$D$는 꼬임 없으므로 (3)의 (i)에 의해 $\lambda_n$은 늘 동형사상입니다. $n = 0$이면 $D \otimes_D D \cong D$이고, $n \ge 1$이면 $H_p(C)$와 $H_{n-p}(E)$ 가운데 하나가 영가군이므로 $H_n(C \otimes_D E)$는 영가군입니다.
:::

:::check[(1)의 짧은 완전열에서 Tor₁ 쪽의 직합은 왜 차수의 합이 $n$이 아니라 $n - 1$인가?]
$\operatorname{Tor}_1^D(H_p(C), H_q(E))$의 원소는 $B_p(C) \otimes_D H_q(E)$ 안에 있고, $B_p(C)$의 원소는 $C_{p+1}$의 사슬의 경계입니다. 그것을 만드는 순환은 $C_{p+1} \otimes_D E_q$의 성분을 가지므로 차수가 $p + q + 1$입니다.
:::
