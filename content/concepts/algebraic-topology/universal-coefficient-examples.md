---
title: 보편 계수 정리의 예
title_en: Examples of the Universal Coefficient Theorem
aliases: [보편 계수 정리로 하는 계산, 정수 호몰로지로 계수 바꾸기, 법 n 계수 호몰로지의 원소의 개수, computing homology with other coefficients, homology with finite coefficients]
kind: proposition
field: algebraic-topology
msc: ["55N10", "55U20", "13D07"]
level: undergrad
summary: "정수 계수 호몰로지의 베티 수와 꼬임 계수로 다른 계수의 호몰로지를 적는 공식을 준다. 원환면, 사영평면, 클라인 병 모양의 복합체에서 앞서 직접 계산한 답과 맞추어 보고, ℚ 와 ℚ/ℤ 계수를 계산한다. 끝으로 모든 n ≥ 2 에서 ℤ_n 계수 호몰로지의 원소의 개수를 알면 정수 계수 호몰로지가 정해짐을 증명한다."
requires: [greatest-common-divisor, integers-modulo-n, ring-homomorphism, module, module-homomorphism, first-isomorphism-theorem-for-modules, direct-sum-of-modules, finitely-generated-abelian-group, fundamental-theorem-of-finitely-generated-abelian-groups, tensor-product-with-a-quotient-ring, tensor-product-and-direct-sums, first-tor-module, tor-of-cyclic-modules, abstract-simplicial-complex, simplicial-homology, betti-numbers-and-torsion-coefficients, universal-coefficient-theorem, seven-vertex-torus-complex, six-vertex-projective-plane-complex, klein-bottle-complex, complex-with-prescribed-first-homology, field-coefficients-detect-torsion]
proof: full
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "Example 8.4.3, Example 8.4.4, p. 178; 8장 1절의 표, p. 169"
    checked: original
    note: "출처는 원환면과 클라인 병의 ℤ₂ 계수 호몰로지를 보편 계수 정리로 계산한다. 이 항목은 공간 대신 두 복합체 T 와 N 을 쓰고, 계수를 ℤ_q 로, 더 넓게는 모든 가환환과 아벨군으로 바꾸었다. (1)은 보편 계수 정리의 직합에 순환군과의 텐서곱과 Tor₁ 의 값을 넣은 것이고, 그 값이 p. 169 의 표에 있다. (2)의 사영평면 모양 복합체와 Ξ_k 는 이 사이트의 복합체이고, (3)과 (4)는 (1)에서 이끌어 낸다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$K$와 $L$이 [[abstract-simplicial-complex|단체 복합체]]이고 $p$가 정수라 하자. 정수 계수의 [[simplicial-homology|단체 호몰로지]] $H_p(K; \mathbb{Z})$를 $H_p(K)$로 쓴다. 베티 수 $b_p(K)$와 꼬임 계수는 [[betti-numbers-and-torsion-coefficients|베티 수와 꼬임 계수]]의 것이다. $c_1, \dots, c_s$를 $K$의 차원 $p$의 꼬임 계수, $e_1, \dots, e_t$를 차원 $p - 1$의 꼬임 계수라 하자. $s$와 $t$는 $0$일 수 있다. 아벨군은 [[module|가군]]의 뜻에서 $\mathbb{Z}$-가군으로 보고, 직합은 [[direct-sum-of-modules|가군의 유한 직합]]의 것, $\cong$은 [[module-homomorphism|가군 준동형과 동형사상]]의 것이다. $\mathbb{Z}_n$은 [[integers-modulo-n|법 n의 정수]], $\gcd$는 [[greatest-common-divisor|최대공약수]]이다. 아벨군 $A$와 정수 $m$에 대하여
$$
A[m] = \{x \in A : mx = 0_A\}
$$
으로 쓴다. $C(K; \mathbb{Z}) \otimes_{\mathbb{Z}} A$는 [[universal-coefficient-theorem|호몰로지의 보편 계수 정리]]의 (1)의 사슬 복합체이고, 그 $p$번째 호몰로지를 $H_p(C(K) \otimes A)$로 쓴다.

1. (정수 계수에서 읽는 공식)
   - (i) $A$가 아벨군이면
     $$
     \begin{aligned}
     &H_p(C(K) \otimes A) \\
     &\cong \bigoplus_{i=1}^{s} A/c_iA \oplus A^{b_p(K)} \\
     &\quad \oplus \bigoplus_{j=1}^{t} A[e_j]
     \end{aligned}
     $$
     이다.
   - (ii) $R$가 단위원을 갖는 가환환이면 $R$-가군으로
     $$
     \begin{aligned}
     &H_p(K; R) \\
     &\cong \bigoplus_{i=1}^{s} R/c_iR \oplus R^{b_p(K)} \\
     &\quad \oplus \bigoplus_{j=1}^{t} R[e_j]
     \end{aligned}
     $$
     이다. 정수 $m$에 대하여 $mR = \{ma : a \in R\}$이고, $mR$와 $R[m]$은 $R$의 아이디얼이다.
2. (네 복합체) $T$는 [[seven-vertex-torus-complex|꼭짓점 일곱인 원환면 모양 복합체]], $P$는 [[six-vertex-projective-plane-complex|꼭짓점 여섯인 사영평면 모양 복합체]], $N$은 [[klein-bottle-complex|클라인 병 모양 복합체]], $k \ge 2$인 정수 $k$에 대하여 $\Xi_k$는 [[complex-with-prescribed-first-homology|1번째 호몰로지가 R/kR인 복합체]]의 것이다. 정수 계수 호몰로지만으로 (1)에서 얻는 답은 다음과 같다.
   - (i) $R$가 단위원을 갖는 가환환이고 $K$가 넷 가운데 하나이면 $H_0(K; R) \cong R$이고, $p \notin \{0, 1, 2\}$이면 $H_p(K; R)$는 영가군이다. 나머지는 $R$-가군으로 다음과 동형이고, 네 항목이 직접 계산한 결과와 같다.

     | $K$ | $H_1(K; R)$ | $H_2(K; R)$ |
     |---|---|---|
     | $T$ | $R \oplus R$ | $R$ |
     | $P$ | $R/2R$ | $R[2]$ |
     | $N$ | $R \oplus R/2R$ | $R[2]$ |
     | $\Xi_k$ | $R/kR$ | $R[k]$ |

   - (ii) $q \ge 2$인 정수 $q$에서 $R = \mathbb{Z}_q$이고 $d = \gcd(2, q)$, $d_k = \gcd(k, q)$이면, $H_1(K; \mathbb{Z}_q)$와 $H_2(K; \mathbb{Z}_q)$는 아벨군으로 다음과 동형이다.

     | $K$ | $H_1$ | $H_2$ |
     |---|---|---|
     | $T$ | $\mathbb{Z}_q \oplus \mathbb{Z}_q$ | $\mathbb{Z}_q$ |
     | $P$ | $\mathbb{Z}_d$ | $\mathbb{Z}_d$ |
     | $N$ | $\mathbb{Z}_q \oplus \mathbb{Z}_d$ | $\mathbb{Z}_d$ |
     | $\Xi_k$ | $\mathbb{Z}_{d_k}$ | $\mathbb{Z}_{d_k}$ |

3. (계수 $\mathbb{Q}$와 $\mathbb{Q}/\mathbb{Z}$) $G_{\mathrm{tor}}$는 [[finitely-generated-abelian-group|유한생성 아벨군]]의 것이다.
   - (i) $H_p(K; \mathbb{Q}) \cong \mathbb{Q}^{b_p(K)}$이다.
   - (ii) $H_p(C(K) \otimes \mathbb{Q}/\mathbb{Z}) \cong (\mathbb{Q}/\mathbb{Z})^{b_p(K)} \oplus H_{p-1}(K)_{\mathrm{tor}}$이다. 특히 $P$에서는 $p = 0, 1, 2$일 때 차례로 $\mathbb{Q}/\mathbb{Z}$, 영가군, $\mathbb{Z}_2$와 동형이다.
4. (원소의 개수와 정수 계수 호몰로지)
   - (i) $n \ge 2$이면 $H_p(K; \mathbb{Z}_n)$은 유한집합이고
     $$
     \begin{aligned}
     &|H_p(K; \mathbb{Z}_n)| \\
     &\ = n^{b_p(K)} \prod_{i=1}^{s} \gcd(c_i, n) \\
     &\quad \cdot \prod_{j=1}^{t} \gcd(e_j, n)
     \end{aligned}
     $$
     이다.
   - (ii) $H_p(K) \cong H_p(L)$이고 $H_{p-1}(K) \cong H_{p-1}(L)$이면, 단위원을 갖는 모든 가환환 $R$에서 $H_p(K; R) \cong H_p(L; R)$이고 모든 아벨군 $A$에서 $H_p(C(K) \otimes A) \cong H_p(C(L) \otimes A)$이다.
   - (iii) $G$와 $G'$이 유한생성 아벨군이고 모든 $n \ge 2$에서 $|G/nG| = |G'/nG'|$이면 $G \cong G'$이다.
   - (iv) 모든 정수 $q$와 모든 $n \ge 2$에서 $|H_q(K; \mathbb{Z}_n)| = |H_q(L; \mathbb{Z}_n)|$이면 모든 정수 $q$에서 $H_q(K) \cong H_q(L)$이다.
:::

:::english
Let $K$ and $L$ be simplicial complexes and let $p$ be an integer. We write $H_p(K)$ for the simplicial homology $H_p(K; \mathbb{Z})$ with integer coefficients. Betti numbers $b_p(K)$ and torsion coefficients are those of Betti numbers and torsion coefficients. Let $c_1, \dots, c_s$ be the torsion coefficients of $K$ in dimension $p$ and $e_1, \dots, e_t$ those in dimension $p - 1$. $s$ and $t$ may be $0$. Abelian groups are regarded as $\mathbb{Z}$-modules in the sense of modules, direct sums are those of the finite direct sum of modules, and $\cong$ is that of module homomorphisms. $\mathbb{Z}_n$ is the integers modulo $n$ and $\gcd$ is the greatest common divisor. For an abelian group $A$ and an integer $m$ we write
$$
A[m] = \{x \in A : mx = 0_A\}.
$$
$C(K; \mathbb{Z}) \otimes_{\mathbb{Z}} A$ is the chain complex of (1) of the universal coefficient theorem for homology, and we write its $p$-th homology as $H_p(C(K) \otimes A)$.

1. (Formulas read from integer coefficients)
   - (i) If $A$ is an abelian group, then
     $$
     \begin{aligned}
     &H_p(C(K) \otimes A) \\
     &\cong \bigoplus_{i=1}^{s} A/c_iA \oplus A^{b_p(K)} \\
     &\quad \oplus \bigoplus_{j=1}^{t} A[e_j].
     \end{aligned}
     $$
   - (ii) If $R$ is a commutative ring with identity, then as $R$-modules
     $$
     \begin{aligned}
     &H_p(K; R) \\
     &\cong \bigoplus_{i=1}^{s} R/c_iR \oplus R^{b_p(K)} \\
     &\quad \oplus \bigoplus_{j=1}^{t} R[e_j].
     \end{aligned}
     $$
     For an integer $m$, $mR = \{ma : a \in R\}$, and $mR$ and $R[m]$ are ideals of $R$.
2. (Four complexes) $T$ is that of the seven-vertex torus-shaped complex, $P$ that of the six-vertex projective-plane-shaped complex, $N$ that of the Klein-bottle-shaped complex, and for an integer $k \ge 2$, $\Xi_k$ is that of the complex whose first homology is $R/kR$. The answers obtained by (1) from integer homology alone are as follows.
   - (i) If $R$ is a commutative ring with identity and $K$ is one of the four, then $H_0(K; R) \cong R$, and $H_p(K; R)$ is a zero module if $p \notin \{0, 1, 2\}$. The rest are isomorphic as $R$-modules to the following, and agree with the direct computations of the four entries.

     | $K$ | $H_1(K; R)$ | $H_2(K; R)$ |
     |---|---|---|
     | $T$ | $R \oplus R$ | $R$ |
     | $P$ | $R/2R$ | $R[2]$ |
     | $N$ | $R \oplus R/2R$ | $R[2]$ |
     | $\Xi_k$ | $R/kR$ | $R[k]$ |

   - (ii) If $q \ge 2$ is an integer, $R = \mathbb{Z}_q$, $d = \gcd(2, q)$ and $d_k = \gcd(k, q)$, then $H_1(K; \mathbb{Z}_q)$ and $H_2(K; \mathbb{Z}_q)$ are isomorphic as abelian groups to the following.

     | $K$ | $H_1$ | $H_2$ |
     |---|---|---|
     | $T$ | $\mathbb{Z}_q \oplus \mathbb{Z}_q$ | $\mathbb{Z}_q$ |
     | $P$ | $\mathbb{Z}_d$ | $\mathbb{Z}_d$ |
     | $N$ | $\mathbb{Z}_q \oplus \mathbb{Z}_d$ | $\mathbb{Z}_d$ |
     | $\Xi_k$ | $\mathbb{Z}_{d_k}$ | $\mathbb{Z}_{d_k}$ |

3. (Coefficients $\mathbb{Q}$ and $\mathbb{Q}/\mathbb{Z}$) $G_{\mathrm{tor}}$ is that of finitely generated abelian groups.
   - (i) $H_p(K; \mathbb{Q}) \cong \mathbb{Q}^{b_p(K)}$.
   - (ii) $H_p(C(K) \otimes \mathbb{Q}/\mathbb{Z}) \cong (\mathbb{Q}/\mathbb{Z})^{b_p(K)} \oplus H_{p-1}(K)_{\mathrm{tor}}$. In particular, for $P$ and $p = 0, 1, 2$ it is isomorphic to $\mathbb{Q}/\mathbb{Z}$, a zero module and $\mathbb{Z}_2$, respectively.
4. (Numbers of elements and integer homology)
   - (i) If $n \ge 2$, then $H_p(K; \mathbb{Z}_n)$ is a finite set and
     $$
     \begin{aligned}
     &|H_p(K; \mathbb{Z}_n)| \\
     &\ = n^{b_p(K)} \prod_{i=1}^{s} \gcd(c_i, n) \\
     &\quad \cdot \prod_{j=1}^{t} \gcd(e_j, n).
     \end{aligned}
     $$
   - (ii) If $H_p(K) \cong H_p(L)$ and $H_{p-1}(K) \cong H_{p-1}(L)$, then $H_p(K; R) \cong H_p(L; R)$ for every commutative ring $R$ with identity, and $H_p(C(K) \otimes A) \cong H_p(C(L) \otimes A)$ for every abelian group $A$.
   - (iii) If $G$ and $G'$ are finitely generated abelian groups and $|G/nG| = |G'/nG'|$ for all $n \ge 2$, then $G \cong G'$.
   - (iv) If $|H_q(K; \mathbb{Z}_n)| = |H_q(L; \mathbb{Z}_n)|$ for all integers $q$ and all $n \ge 2$, then $H_q(K) \cong H_q(L)$ for all integers $q$.
:::

## 직관

보편 계수 정리는 정수 계수 호몰로지에 다른 계수의 답이 모두 들어 있다고 말합니다. (1)은 그것을 바로 쓸 수 있는 공식으로 바꿉니다. 꼬임 계수 $c$ 하나는 두 군데에 흔적을 남깁니다. 같은 차원에는 $R/cR$로, 한 차원 위에는 $R[c]$로 나타납니다. 베티 수 하나는 같은 차원에 $R$ 하나로만 나타납니다.

$P$의 정수 계수 호몰로지에는 $H_1(P) \cong \mathbb{Z}_2$가 있고 $H_2(P)$는 영가군입니다. $\mathbb{Z}_2$ 계수로 바꾸면 이 꼬임 계수 $2$ 하나가 $H_1$과 $H_2$에 하나씩 나타납니다. $2$가 가역원인 환에서는 두 흔적이 모두 사라집니다.

계수 $\mathbb{Q}$와 $\mathbb{Q}/\mathbb{Z}$는 반대로 움직입니다. $\mathbb{Q}$는 꼬임을 지우고 베티 수만 남깁니다. $\mathbb{Q}/\mathbb{Z}$에서는 $R/cR$ 쪽의 흔적이 사라지고 꼬임이 한 차원 위로 옮겨 가 나타납니다.

거꾸로 다른 계수의 답을 모아 정수 계수를 되찾을 수도 있습니다. 체 계수의 차원만으로는 $\mathbb{Z}_2$와 $\mathbb{Z}_4$의 차이를 볼 수 없었습니다. (4)는 $\mathbb{Z}_n$ 계수를 모든 $n$에서 쓰면 원소의 개수만으로 충분하다고 말합니다. $\mathbb{Z}_2$와 $\mathbb{Z}_4$는 $n = 4$에서 갈립니다.

## 증명

:::idea
보편 계수 정리의 갈라짐에 $H_p(K)$와 $H_{p-1}(K)$의 순환 가군 분해를 넣으면 (1)이다. (4)의 (iii)은 $n$이 소수 $\ell$의 거듭제곱 $\ell^k$일 때의 개수를 $\ell^{k-1}$일 때의 개수로 나누어, $k$제곱 이상인 기본 인자를 센다.
:::

:::hint
$|H_q(K; \mathbb{Z}_n)|$에는 $H_q(K)$의 몫과 $H_{q-1}(K)$의 꼬임이 섞여 있다. $q$를 어느 쪽에서부터 올라가면 둘을 떼어 낼 수 있는가?
:::

:::proof
**(1)** (i) 보편 계수 정리의 (4)에 의해 $H_p(C(K) \otimes A)$는 $H_p(K) \otimes_{\mathbb{Z}} A$와 $\operatorname{Tor}_1^{\mathbb{Z}}(H_{p-1}(K), A)$의 직합과 동형이다. 베티 수와 꼬임 계수의 (3)에 의해
$$
\begin{aligned}
H_p(K) &\cong \mathbb{Z}_{c_1} \oplus \cdots \oplus \mathbb{Z}_{c_s} \oplus \mathbb{Z}^{b_p(K)}, \\
H_{p-1}(K) &\cong \mathbb{Z}_{e_1} \oplus \cdots \oplus \mathbb{Z}_{e_t} \oplus \mathbb{Z}^{b_{p-1}(K)}
\end{aligned}
$$
이다. [[tensor-product-and-direct-sums|텐서곱과 직합]]의 (2)와 [[tensor-product-with-a-quotient-ring|R/I 와의 텐서곱]]의 (1), (2)에 의해 $H_p(K) \otimes_{\mathbb{Z}} A$는 $A/c_1A, \dots, A/c_sA$와 $b_p(K)$개의 $A$의 직합과 동형이다. [[first-tor-module|첫째 꼬임곱 Tor₁]]의 (5)에 의해 $\operatorname{Tor}_1^{\mathbb{Z}}(H_{p-1}(K), A)$는 각 $\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}_{e_j}, A)$와 $b_{p-1}(K)$개의 $\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}, A)$의 직합과 동형이다. $e_j$는 $0$이 아닌 정수이므로 [[tor-of-cyclic-modules|순환 가군과 유한생성 아벨군의 Tor₁]]의 (2)에 의해 앞의 것은 $A[e_j]$와 동형이다. $\mathbb{Z} = \mathbb{Z}/0\mathbb{Z}$로 보면 $\operatorname{Ann}_{\mathbb{Z}}(0) = \mathbb{Z}$이므로 같은 (2)에 의해 뒤의 것은 $A/A$, 곧 영가군과 동형이다.

(ii) $\eta(m) = m \cdot 1$로 정한 $\eta : \mathbb{Z} \to R$는 [[ring-homomorphism|환 준동형]]이고, 이것으로 $R$를 $\mathbb{Z}$-가군으로 보면 $m$배는 정수배와 같다. 보편 계수 정리의 (5)에 의해 $H_p(K; R)$는 $R$-가군으로 $H_p(K) \otimes_{\mathbb{Z}} R$와 $\operatorname{Tor}_1^{\mathbb{Z}}(H_{p-1}(K), R)$의 직합과 동형이다. (i)의 동형사상을 $A = R$에서 $R$-준동형으로 잡을 수 있음을 보이면 된다.

$H_p(K) \otimes_{\mathbb{Z}} R$ 쪽에서 쓴 것은 첫째 자리의 준동형 $g$에 대한 $g \otimes i_R$, 직합의 성분으로 나누는 함수, 그리고 $[m] \otimes a$를 $ma + cR$로, $m \otimes a$를 $ma$로 보내는 함수이다. 순수 텐서 $x \otimes a$를 $x \otimes sa$로 바꾸면 값이 $s$배가 되므로 모두 $R$-준동형이다.

$\operatorname{Tor}_1^{\mathbb{Z}}(M, R)$에서 $s \in R$의 스칼라배는 $\operatorname{Tor}_1^{\mathbb{Z}}(i_M, m_s)$이다. 첫째 꼬임곱 Tor₁의 (4)의 (i)에 의해 $g : M \to M'$에 대한 $\operatorname{Tor}_1^{\mathbb{Z}}(g, i_R)$는 이것과 교환되므로 $R$-준동형이고, 그 (5)의 동형사상도 이런 것을 성분으로 가지므로 그렇다. $e$가 $0$이 아닌 정수이면 $x$를 $ex$로, $x$를 $[x]$로 보내는 준동형이 이루는 $\mathbb{Z}_e$의 평탄 표시 $\varepsilon : 0 \to \mathbb{Z} \to \mathbb{Z} \to \mathbb{Z}_e \to 0$에서, $x \otimes a$를 $xa$로 보내는 동형사상 $\mathbb{Z} \otimes_{\mathbb{Z}} R \to R$는 $\operatorname{Tor}_\varepsilon(R)$를 $R[e]$로 보낸다. $\operatorname{Tor}_\varepsilon(m_s)$는 $x \otimes a$를 $x \otimes sa$로 보내므로 이 동형사상으로 $s$배가 되고, $c_\varepsilon$은 그 항목의 (4)의 (iv)의 둘째 식에 의해 $\operatorname{Tor}_1^{\mathbb{Z}}(i, m_s)$를 $\operatorname{Tor}_\varepsilon(m_s)$로 옮긴다. 따라서 $\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}_e, R) \cong R[e]$는 $R$-가군의 동형이다. $mR$와 $R[m]$이 아이디얼인 것은 $s(ma) = m(sa)$에서 나온다.

**(2)** (i) 네 항목의 진술에서 $R = \mathbb{Z}$로 두면 정수 계수 호몰로지는 다음과 같다. 네 복합체에서 모두 $H_0 \cong \mathbb{Z}$이고, $p \notin \{0, 1, 2\}$이면 $H_p$는 영가군이다. $H_1$은 $T$, $P$, $N$, $\Xi_k$에서 차례로 $\mathbb{Z} \oplus \mathbb{Z}$, $\mathbb{Z}_2$, $\mathbb{Z} \oplus \mathbb{Z}_2$, $\mathbb{Z}_k$와 동형이다. $H_2$는 $T$에서 $\mathbb{Z}$와 동형이고, $0$이 아닌 정수 $m$에서 $ma = 0$인 정수 $a$는 $0$뿐이므로 나머지에서는 영가군이다. [[fundamental-theorem-of-finitely-generated-abelian-groups|유한생성 아벨군의 기본정리]]의 (3)에 의해 베티 수와 꼬임 계수는 이 분해에서 그대로 읽힌다. 꼬임 계수가 있는 차원은 $1$뿐이고, 그 열은 $T$에서 비어 있고 $P$와 $N$에서 $2$, $\Xi_k$에서 $k$이다. 이것을 (1)의 (ii)에 넣으면 표가 나온다. 네 항목의 (3)이나 (4)에 있는 $R$ 계수의 결과와 견주면 같다.

(ii) $\mathbb{Z}_q/k\mathbb{Z}_q \cong \mathbb{Z}_{d_k}$는 R/I 와의 텐서곱의 (2)와 (5)에서, $\mathbb{Z}_q[k] \cong \mathbb{Z}_{d_k}$는 순환 가군과 유한생성 아벨군의 Tor₁의 (2)와 (4)의 (i)에서 나온다. $k = 2$이면 $d_k = d$이다.

**(3)** (i) $c$가 $0$이 아닌 정수이면 $\mathbb{Q}/c\mathbb{Q}$와 $\mathbb{Q}[c]$는 영가군이다. (1)의 (ii)에 넣는다.

(ii) $A = \mathbb{Q}/\mathbb{Z}$이고 $c$가 자연수라 하자. 유리수 $x$에서 $[x] = c[x/c]$이므로 $A/cA$는 영가군이다. $m$을 $[m/c]$로 보내는 준동형 $\mathbb{Z} \to A$의 핵은 $c\mathbb{Z}$이다. 유리수 $x$에서 $c[x] = 0$인 것은 정확히 $cx$가 정수일 때이므로 그 상은 $A[c]$이다. [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]에 의해 $A[c] \cong \mathbb{Z}_c$이다. (1)의 (i)에 넣으면 $H_p(C(K) \otimes A)$는 $A^{b_p(K)}$와 $\mathbb{Z}_{e_1} \oplus \cdots \oplus \mathbb{Z}_{e_t}$의 직합과 동형이고, 뒤의 것은 기본정리의 (6)에 의해 $H_{p-1}(K)_{\mathrm{tor}}$와 동형이다. $P$에서는 $b_0 = 1$, $b_1 = b_2 = 0$이고 $H_1(P) \cong \mathbb{Z}_2$이며 $H_{-1}(P)$와 $H_0(P)$의 꼬임 부분은 영가군이다.

**(4)** (i) (2)의 (ii)의 증명과 같은 두 동형에서 $\mathbb{Z}_n/c\mathbb{Z}_n \cong \mathbb{Z}_{\gcd(c, n)}$이고 $\mathbb{Z}_n[e] \cong \mathbb{Z}_{\gcd(e, n)}$이다. (1)의 (ii)에 넣고 원소의 개수를 센다.

(ii) 베티 수와 꼬임 계수의 (4)에 의해 $K$와 $L$에서 (1)의 공식에 들어가는 수가 모두 같다.

(iii) 기본정리의 (4)에 의해 소수의 거듭제곱의 열 $\ell_1^{f_1}, \dots, \ell_m^{f_m}$($f_i \ge 1$)과 $r \ge 0$으로 $G \cong \mathbb{Z}_{\ell_1^{f_1}} \oplus \cdots \oplus \mathbb{Z}_{\ell_m^{f_m}} \oplus \mathbb{Z}^r$이다. $\ell$이 소수이고 $k \ge 0$이면 텐서곱과 직합의 (2)와 R/I 와의 텐서곱의 (2), (5)에 의해 $G/\ell^kG$는 $\mathbb{Z}_{\gcd(\ell_i^{f_i}, \ell^k)}$($1 \le i \le m$)와 $r$개의 $\mathbb{Z}_{\ell^k}$의 직합과 동형이다. $\ell_i = \ell$이면 $\gcd(\ell_i^{f_i}, \ell^k) = \ell^{\min(f_i, k)}$이고, $\ell_i \ne \ell$이면 $1$이다. 따라서 $k \ge 1$이면
$$
\begin{aligned}
&\frac{|G/\ell^kG|}{|G/\ell^{k-1}G|} = \ell^{\,r + a_{\ell,k}}, \\
&a_{\ell,k} = |\{i : \ell_i = \ell,\ f_i \ge k\}|
\end{aligned}
$$
이다. $G'$에 대한 수를 $r'$, $a'_{\ell,k}$로 쓰자. $n = \ell^k$와 $n = \ell^{k-1}$에서 가정을 쓰면($k = 1$이면 $|G/G| = 1 = |G'/G'|$이다) 모든 소수 $\ell$과 모든 $k \ge 1$에서 $r + a_{\ell,k} = r' + a'_{\ell,k}$이다. $k$가 $G$와 $G'$의 모든 지수보다 크면 $a_{\ell,k} = a'_{\ell,k} = 0$이므로 $r = r'$이고, 따라서 모든 $\ell$과 $k$에서 $a_{\ell,k} = a'_{\ell,k}$이다. $\ell_i^{f_i} = \ell^k$인 $i$의 개수는 $a_{\ell,k} - a_{\ell,k+1}$이므로 두 열은 순서만 다르다. 직합의 순서를 바꾸어도 동형이므로 $G \cong G'$이다.

(iv) $q$에 관한 귀납으로 보인다. $q < 0$이면 $H_q(K)$와 $H_q(L)$은 단체 호몰로지의 (3)에 의해 영가군이다. $q \ge 0$이고 $H_{q-1}(K) \cong H_{q-1}(L)$이라 하자. 보편 계수 정리의 (5)와 R/I 와의 텐서곱의 (2)에 의해 $n \ge 2$이면
$$
\begin{aligned}
|H_q(K; \mathbb{Z}_n)| &= |H_q(K)/nH_q(K)| \\
&\quad \cdot |\operatorname{Tor}_1^{\mathbb{Z}}(H_{q-1}(K), \mathbb{Z}_n)|
\end{aligned}
$$
이고, $L$에서도 같은 식이 성립한다. 귀납 가정에 의해 두 식의 $\operatorname{Tor}_1$의 원소의 개수는 같고, $1$ 이상인 유한한 수이다. 따라서 모든 $n \ge 2$에서 $|H_q(K)/nH_q(K)| = |H_q(L)/nH_q(L)|$이다. $H_q(K)$와 $H_q(L)$은 유한생성 아벨군이므로 (iii)에 의해 $H_q(K) \cong H_q(L)$이다.
:::

## 예시와 반례

:::example[$T$와 $N$을 $\mathbb{Z}_2$와 $\mathbb{Z}_3$에서 견주기]
$\mathbb{Z}_2$ 계수에서는 (2)에 의해 $T$와 $N$ 모두 $H_1$의 원소가 $4$개, $H_2$의 원소가 $2$개입니다. $T$에서는 $H_1(T) \cong \mathbb{Z} \oplus \mathbb{Z}$와 $H_2(T) \cong \mathbb{Z}$의 베티 수가 이 수를 줍니다. $N$에서는 $H_1(N) \cong \mathbb{Z} \oplus \mathbb{Z}_2$의 꼬임 계수 $2$가 $H_1$과 $H_2$에 하나씩 나누어 줍니다. 같은 수가 다른 까닭으로 나온 것입니다.

$\mathbb{Z}_3$ 계수에서는 $\gcd(2, 3) = 1$이므로 $N$의 꼬임 계수가 흔적을 남기지 않습니다. $T$에서는 $H_1$과 $H_2$의 원소가 $9$개와 $3$개이고, $N$에서는 $3$개와 $1$개입니다.
:::

:::example[꼬임 계수 $6$을 여러 계수로 보기]
$\Xi_6$에서 $H_1(\Xi_6) \cong \mathbb{Z}_6$입니다. $q = 2, 3, 4, 5, 9$에서 $H_1(\Xi_6; \mathbb{Z}_q)$와 $H_2(\Xi_6; \mathbb{Z}_q)$는 둘 다 원소가 차례로 $2, 3, 2, 1, 3$개입니다. $q = 4$에서도 $2$인 것은 $6$이 $4$의 배수가 아니기 때문이고, $q = 9$에서도 같은 까닭입니다.
:::

:::counterexample[소수 $\ell$에서의 $\mathbb{Z}_\ell$ 계수만으로는 정해지지 않는다]
$\Xi_2$와 $\Xi_4$는 모든 소수 $\ell$과 모든 $p$에서 $|H_p(\Xi_2; \mathbb{Z}_\ell)| = |H_p(\Xi_4; \mathbb{Z}_\ell)|$입니다. $\gcd(2, \ell) = \gcd(4, \ell)$이기 때문입니다. 그러나 $\mathbb{Z}_2$와 $\mathbb{Z}_4$는 동형이 아닙니다. [[field-coefficients-detect-torsion|계수에 따라 달라지는 호몰로지]]의 (4)의 (iv)에서 본 것처럼 $\mathbb{Z}_4$ 계수의 $H_1$은 원소가 $2$개와 $4$개입니다. (4)의 (iv)의 가정에서 $n$을 소수로만 좁힐 수 없습니다.
:::

:::counterexample[차원 하나의 호몰로지만으로는 계수를 바꿀 수 없다]
$P$와 꼭짓점 하나로 된 복합체 $Q$를 봅시다. $H_2(P)$와 $H_2(Q)$는 둘 다 영가군이지만, $H_2(P; \mathbb{Z}_2)$는 원소가 $2$개이고 $H_2(Q; \mathbb{Z}_2)$는 영가군입니다. $Q$에는 $2$-단체가 없기 때문입니다. (4)의 (ii)에서 $H_{p-1}$에 대한 가정을 빼면 거짓입니다.
:::

## 확인 질문

:::check[$H_2(K; \mathbb{Z}_n)$의 원소의 개수가 모든 $n \ge 2$에서 $1$이면 무엇을 알 수 있는가?]
(4)의 (i)의 공식에서 $b_2(K) = 0$이고, 차원 $2$와 차원 $1$의 꼬임 계수 $c$는 모든 $n$에서 $\gcd(c, n) = 1$이어야 합니다. $n = c$로 두면 꼬임 계수가 $2$ 이상이라는 것과 어긋나므로 꼬임 계수가 없습니다. 따라서 $H_2(K)$는 영가군이고 $H_1(K)$에는 꼬임이 없습니다. $b_1(K)$는 알 수 없습니다.
:::

:::check[$2$가 $R$의 가역원이면 $N$의 $R$ 계수 호몰로지는?]
$2R = R$이고 $R[2] = \{0\}$이므로 $H_1(N; R) \cong R$이고 $H_2(N; R)$는 영가군입니다. $R = \mathbb{Z}_3$과 $R = \mathbb{Q}$가 이런 환입니다.
:::
