---
title: Tor₁의 완전열과 평탄성
title_en: The Six-Term Exact Sequence for Tor₁ and Flatness
aliases: [Tor의 완전열, Tor₁의 여섯 항 완전열, Tor₁의 연결 준동형, Tor₁과 평탄 가군, Tor₁에 의한 평탄 판정, six-term exact sequence for Tor, long exact sequence of Tor, characterization of flatness by Tor]
kind: theorem
field: ring-theory
msc: ["13D07", "13C11"]
level: undergrad
summary: "짧은 완전열 0 → N′ → N → N″ → 0 에 M 을 텐서곱하면 왼쪽 끝이 단사가 아닐 수 있다. 그 어긋남을 Tor₁(M, N″) 이 메워 여섯 항의 완전열이 된다. 평탄 가군은 정확히 Tor₁ 이 늘 0 인 가군이고, 유한생성 아이디얼 I 의 Tor₁(M, R/I) 만 보아도 된다."
requires: [integers-modulo-n, module, module-homomorphism, first-tor-module, exact-sequence-of-modules, cyclic-module-and-annihilator, principal-ideal-domain, ideal-generated-by-finitely-many-elements, snake-lemma, tensor-product-of-modules, tensor-product-of-module-homomorphisms, tensor-product-with-a-quotient-ring, symmetry-and-associativity-of-tensor-product, right-exactness-of-tensor-product, flat-module, ideal-criterion-for-flatness, flat-modules-over-special-rings]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Tor groups and flatness 절(Section 00LY), Lemma 00M0, algebra.tex:18302–18323; Lemma 00M5, algebra.tex:18661–18699; Remark 00M6, algebra.tex:18701–18710"
    checked: original
    note: "(1)의 완전열이 00M0 이고, 출처는 Ext 의 완전열과 같은 증명이라고만 적는다. 이 항목은 평탄 표시와 뱀 보조정리로 증명하고, 연결 준동형을 원소로 적어 표시에 관계없다는 것과 자연성을 함께 증명한다. (3)은 00M5 의 (1), (3), (5)이다. 출처의 (2)는 모든 i > 0 의 Tor_i 를 쓰므로 싣지 않았다. (iii)은 두 자리의 대칭으로 더한 것이다. (3)의 증명에서 Tor₁(M, R/I)를 I ⊗ M → R ⊗ M 의 핵으로 읽는 것이 00M6 이다."
  - ref: stacks-project-more-algebra
    loc: "Example 0H80, more-algebra.tex:15929–15942"
    checked: original
    note: "데데킨트 정역 위에서는 번호가 0, 1 이 아닌 Tor 가 모두 0 이라고 적는다. 번호가 2 인 항까지 이은 완전열에 넣으면 주 아이디얼 정역에 대한 (4)의 (i)과 같은 내용이다. 이 항목은 핵도 평탄한 표시로 직접 증명한다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "8장 1절, Theorem 8.1.10, p.165; Theorem 8.1.15 의 3, p.169"
    checked: original
    note: "아벨군에서 한쪽이 꼬임 없으면 Tor 가 0 이고 텐서곱이 짧은 완전열을 보존한다는 것이다. ℤ 위에서는 평탄한 것과 꼬임 없는 것이 같으므로 (3)의 (i)에서 (ii)와 (iii)이 나오는 것에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $M$, $M_1$이 $R$-가군이라 하자. $R$-준동형과 항등함수 $i_M$은 [[module-homomorphism|가군 준동형]]의 것, 완전하다는 말과 짧은 완전열은 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것이다. 텐서곱은 [[tensor-product-of-modules|가군의 텐서곱]]의 것, 준동형의 텐서곱은 [[tensor-product-of-module-homomorphisms|준동형의 텐서곱]]의 것, $c_{M,N} : M \otimes_R N \to N \otimes_R M$은 [[symmetry-and-associativity-of-tensor-product|텐서곱의 교환과 결합]]의 것이고, 평탄하다는 말은 [[flat-module|평탄 가군]]의 것이다. 평탄 표시, 표준 표시 $\varepsilon_M$, $\operatorname{Tor}_\varepsilon(N)$, $\operatorname{Tor}_\varepsilon(\psi)$, $u^N_{\varepsilon,\varepsilon_1}$, $\operatorname{Tor}_1^R(M, N)$, $\operatorname{Tor}_1^R(u, \psi)$, $\sigma_{M,N}$은 [[first-tor-module|첫째 꼬임곱 Tor₁]]의 것이다.

$\varepsilon : 0 \to K \xrightarrow{j} F \xrightarrow{p} M \to 0$이 $M$의 평탄 표시, $\varepsilon_1 : 0 \to K_1 \xrightarrow{j_1} F_1 \xrightarrow{p_1} M_1 \to 0$이 $M_1$의 평탄 표시이고, $0 \to N' \xrightarrow{\varphi} N \xrightarrow{\psi} N'' \to 0$이 $R$-가군의 짧은 완전열이라 하자.

1. (둘째 자리의 완전열)
   - (i) (연결 준동형) $t \in \operatorname{Tor}_\varepsilon(N'')$이면
     $$
     \begin{aligned}
     (i_K \otimes \psi)(w) &= t, \\
     (j \otimes i_N)(w) &= (i_F \otimes \varphi)(v)
     \end{aligned}
     $$
     인 $w \in K \otimes_R N$과 $v \in F \otimes_R N'$이 있다. $(p \otimes i_{N'})(v) \in M \otimes_R N'$은 이런 모든 쌍 $(w, v)$에서 같고, $t$를 이 값으로 보내는 함수 $\delta_\varepsilon : \operatorname{Tor}_\varepsilon(N'') \to M \otimes_R N'$은 $R$-준동형이다.
   - (ii) (여섯 항의 완전열) 다음 열은 완전하다.
     $$
     \begin{aligned}
     &\operatorname{Tor}_\varepsilon(N') \xrightarrow{\operatorname{Tor}_\varepsilon(\varphi)} \operatorname{Tor}_\varepsilon(N) \\
     &\ \xrightarrow{\operatorname{Tor}_\varepsilon(\psi)} \operatorname{Tor}_\varepsilon(N'') \\
     &\ \xrightarrow{\ \delta_\varepsilon\ } M \otimes_R N' \xrightarrow{i_M \otimes \varphi} M \otimes_R N \\
     &\ \xrightarrow{i_M \otimes \psi} M \otimes_R N'' \to 0
     \end{aligned}
     $$
     특히 $\varepsilon = \varepsilon_M$으로 두고 $\delta_M = \delta_{\varepsilon_M}$으로 쓰면 다음 열은 완전하다.
     $$
     \begin{aligned}
     &\operatorname{Tor}_1^R(M, N') \to \operatorname{Tor}_1^R(M, N) \\
     &\ \to \operatorname{Tor}_1^R(M, N'') \\
     &\ \xrightarrow{\ \delta_M\ } M \otimes_R N' \to M \otimes_R N \\
     &\ \to M \otimes_R N'' \to 0
     \end{aligned}
     $$
     처음 두 화살표는 $\operatorname{Tor}_1^R(i_M, \varphi)$와 $\operatorname{Tor}_1^R(i_M, \psi)$이다.
   - (iii) (표시와 $M$에 대한 자연성) $u : M \to M_1$이 $R$-준동형이면 $\delta_{\varepsilon_1} \circ u^{N''}_{\varepsilon,\varepsilon_1} = (u \otimes i_{N'}) \circ \delta_\varepsilon$이다. 특히 $\delta_{M_1} \circ \operatorname{Tor}_1^R(u, i_{N''}) = (u \otimes i_{N'}) \circ \delta_M$이고, $c_\varepsilon = (i_M)^{N''}_{\varepsilon_M,\varepsilon}$에 대하여 $\delta_\varepsilon \circ c_\varepsilon = \delta_M$이다.
   - (iv) (짧은 완전열에 대한 자연성) $0 \to P' \xrightarrow{\varphi_1} P \xrightarrow{\psi_1} P'' \to 0$도 $R$-가군의 짧은 완전열이고, $R$-준동형 $\theta' : N' \to P'$, $\theta : N \to P$, $\theta'' : N'' \to P''$이 $\theta \circ \varphi = \varphi_1 \circ \theta'$, $\theta'' \circ \psi = \psi_1 \circ \theta$를 만족한다고 하자. 둘째 열의 연결 준동형을 $\delta^P_\varepsilon$로 쓰면 $\delta^P_\varepsilon \circ \operatorname{Tor}_\varepsilon(\theta'') = (i_M \otimes \theta') \circ \delta_\varepsilon$이다.
2. (첫째 자리의 완전열) $0 \to M' \xrightarrow{\alpha} M \xrightarrow{\beta} M'' \to 0$이 $R$-가군의 짧은 완전열이고 $L$이 $R$-가군이라 하자. 이 열과 $L$의 표준 표시로 만든 (1)의 연결 준동형을 $\delta_L : \operatorname{Tor}_1^R(L, M'') \to L \otimes_R M'$이라 하고 $\delta'_L = c_{L,M'} \circ \delta_L \circ \sigma_{M'',L}$로 두면 다음 열은 완전하다.
   $$
   \begin{aligned}
   &\operatorname{Tor}_1^R(M', L) \to \operatorname{Tor}_1^R(M, L) \\
   &\ \to \operatorname{Tor}_1^R(M'', L) \xrightarrow{\ \delta'_L\ } M' \otimes_R L \\
   &\ \to M \otimes_R L \to M'' \otimes_R L \to 0
   \end{aligned}
   $$
   이름을 적지 않은 화살표는 차례로 $\operatorname{Tor}_1^R(\alpha, i_L)$, $\operatorname{Tor}_1^R(\beta, i_L)$, $\alpha \otimes i_L$, $\beta \otimes i_L$이다. $\chi : L \to L_1$이 $R$-준동형이면 $\delta'_{L_1} \circ \operatorname{Tor}_1^R(i_{M''}, \chi) = (i_{M'} \otimes \chi) \circ \delta'_L$이다.
3. (평탄성) 다음은 서로 같다.
   - (i) $M$은 평탄하다.
   - (ii) 모든 $R$-가군 $N$에서 $\operatorname{Tor}_1^R(M, N)$은 영가군이다.
   - (iii) 모든 $R$-가군 $N$에서 $\operatorname{Tor}_1^R(N, M)$은 영가군이다.
   - (iv) $R$의 모든 [[ideal-generated-by-finitely-many-elements|유한생성 아이디얼]] $I$에서 $\operatorname{Tor}_1^R(M, R/I)$는 영가군이다.
4. (왼쪽 끝이 단사인 경우) $M$에 $K$도 평탄한 평탄 표시 $0 \to K \to F \to M \to 0$이 있으면, 모든 단사 $R$-준동형 $\varphi : N' \to N$에서 $\operatorname{Tor}_1^R(i_M, \varphi) : \operatorname{Tor}_1^R(M, N') \to \operatorname{Tor}_1^R(M, N)$은 단사이다. 따라서 이때 (1)의 (ii)의 열의 왼쪽 끝에 $0$을 붙여도 완전하다. 다음 두 경우에 그런 표시가 있다.
   - (i) $R$가 [[principal-ideal-domain|주 아이디얼 정역]]이다. $M$은 무엇이어도 된다.
   - (ii) $M \cong R/aR$이고, $a \in R$은 $ra = 0$인 $r \in R$이 $0$뿐인 원소이다.
5. (왼쪽 끝이 단사가 아닌 경우) $R = \mathbb{Z}_4$([[integers-modulo-n|법 n의 정수]])이고 $I = \{[0], [2]\}$이며 $\varphi : I \to R$이 포함 함수이면, $\operatorname{Tor}_1^R(R/I, I)$는 원소가 $2$개이고 $\operatorname{Tor}_1^R(R/I, R)$은 영가군이다. 따라서 $\operatorname{Tor}_1^R(i_{R/I}, \varphi)$는 단사가 아니다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of modules, and let $M$, $M_1$ be $R$-modules. $R$-homomorphisms and the identity function $i_M$ are those of module homomorphisms, and exactness and short exact sequences are those of exact sequences and short exact sequences of modules. Tensor products are those of the tensor product of modules, tensor products of homomorphisms are those of the tensor product of module homomorphisms, $c_{M,N} : M \otimes_R N \to N \otimes_R M$ is that of the symmetry and associativity of the tensor product, and flatness is that of flat modules. Flat presentations, the standard presentation $\varepsilon_M$, $\operatorname{Tor}_\varepsilon(N)$, $\operatorname{Tor}_\varepsilon(\psi)$, $u^N_{\varepsilon,\varepsilon_1}$, $\operatorname{Tor}_1^R(M, N)$, $\operatorname{Tor}_1^R(u, \psi)$ and $\sigma_{M,N}$ are those of the first torsion product Tor₁.

Let $\varepsilon : 0 \to K \xrightarrow{j} F \xrightarrow{p} M \to 0$ be a flat presentation of $M$, $\varepsilon_1 : 0 \to K_1 \xrightarrow{j_1} F_1 \xrightarrow{p_1} M_1 \to 0$ a flat presentation of $M_1$, and $0 \to N' \xrightarrow{\varphi} N \xrightarrow{\psi} N'' \to 0$ a short exact sequence of $R$-modules.

1. (The exact sequence in the second argument)
   - (i) (The connecting homomorphism) If $t \in \operatorname{Tor}_\varepsilon(N'')$, there are $w \in K \otimes_R N$ and $v \in F \otimes_R N'$ with
     $$
     \begin{aligned}
     (i_K \otimes \psi)(w) &= t, \\
     (j \otimes i_N)(w) &= (i_F \otimes \varphi)(v).
     \end{aligned}
     $$
     The element $(p \otimes i_{N'})(v) \in M \otimes_R N'$ is the same for all such pairs $(w, v)$, and the function $\delta_\varepsilon : \operatorname{Tor}_\varepsilon(N'') \to M \otimes_R N'$ sending $t$ to this value is an $R$-homomorphism.
   - (ii) (The six-term exact sequence) The following sequence is exact.
     $$
     \begin{aligned}
     &\operatorname{Tor}_\varepsilon(N') \xrightarrow{\operatorname{Tor}_\varepsilon(\varphi)} \operatorname{Tor}_\varepsilon(N) \\
     &\ \xrightarrow{\operatorname{Tor}_\varepsilon(\psi)} \operatorname{Tor}_\varepsilon(N'') \\
     &\ \xrightarrow{\ \delta_\varepsilon\ } M \otimes_R N' \xrightarrow{i_M \otimes \varphi} M \otimes_R N \\
     &\ \xrightarrow{i_M \otimes \psi} M \otimes_R N'' \to 0
     \end{aligned}
     $$
     In particular, taking $\varepsilon = \varepsilon_M$ and writing $\delta_M = \delta_{\varepsilon_M}$, the following sequence is exact.
     $$
     \begin{aligned}
     &\operatorname{Tor}_1^R(M, N') \to \operatorname{Tor}_1^R(M, N) \\
     &\ \to \operatorname{Tor}_1^R(M, N'') \\
     &\ \xrightarrow{\ \delta_M\ } M \otimes_R N' \to M \otimes_R N \\
     &\ \to M \otimes_R N'' \to 0
     \end{aligned}
     $$
     The first two arrows are $\operatorname{Tor}_1^R(i_M, \varphi)$ and $\operatorname{Tor}_1^R(i_M, \psi)$.
   - (iii) (Naturality in the presentation and in $M$) If $u : M \to M_1$ is an $R$-homomorphism, then $\delta_{\varepsilon_1} \circ u^{N''}_{\varepsilon,\varepsilon_1} = (u \otimes i_{N'}) \circ \delta_\varepsilon$. In particular $\delta_{M_1} \circ \operatorname{Tor}_1^R(u, i_{N''}) = (u \otimes i_{N'}) \circ \delta_M$, and $\delta_\varepsilon \circ c_\varepsilon = \delta_M$ for $c_\varepsilon = (i_M)^{N''}_{\varepsilon_M,\varepsilon}$.
   - (iv) (Naturality in the short exact sequence) Let $0 \to P' \xrightarrow{\varphi_1} P \xrightarrow{\psi_1} P'' \to 0$ also be a short exact sequence of $R$-modules, and let the $R$-homomorphisms $\theta' : N' \to P'$, $\theta : N \to P$, $\theta'' : N'' \to P''$ satisfy $\theta \circ \varphi = \varphi_1 \circ \theta'$ and $\theta'' \circ \psi = \psi_1 \circ \theta$. Writing $\delta^P_\varepsilon$ for the connecting homomorphism of the second sequence, $\delta^P_\varepsilon \circ \operatorname{Tor}_\varepsilon(\theta'') = (i_M \otimes \theta') \circ \delta_\varepsilon$.
2. (The exact sequence in the first argument) Let $0 \to M' \xrightarrow{\alpha} M \xrightarrow{\beta} M'' \to 0$ be a short exact sequence of $R$-modules and $L$ an $R$-module. Let $\delta_L : \operatorname{Tor}_1^R(L, M'') \to L \otimes_R M'$ be the connecting homomorphism of (1) made from this sequence and the standard presentation of $L$, and put $\delta'_L = c_{L,M'} \circ \delta_L \circ \sigma_{M'',L}$. Then the following sequence is exact.
   $$
   \begin{aligned}
   &\operatorname{Tor}_1^R(M', L) \to \operatorname{Tor}_1^R(M, L) \\
   &\ \to \operatorname{Tor}_1^R(M'', L) \xrightarrow{\ \delta'_L\ } M' \otimes_R L \\
   &\ \to M \otimes_R L \to M'' \otimes_R L \to 0
   \end{aligned}
   $$
   The unnamed arrows are, in order, $\operatorname{Tor}_1^R(\alpha, i_L)$, $\operatorname{Tor}_1^R(\beta, i_L)$, $\alpha \otimes i_L$ and $\beta \otimes i_L$. If $\chi : L \to L_1$ is an $R$-homomorphism, then $\delta'_{L_1} \circ \operatorname{Tor}_1^R(i_{M''}, \chi) = (i_{M'} \otimes \chi) \circ \delta'_L$.
3. (Flatness) The following are equivalent.
   - (i) $M$ is flat.
   - (ii) $\operatorname{Tor}_1^R(M, N)$ is a zero module for every $R$-module $N$.
   - (iii) $\operatorname{Tor}_1^R(N, M)$ is a zero module for every $R$-module $N$.
   - (iv) $\operatorname{Tor}_1^R(M, R/I)$ is a zero module for every finitely generated ideal $I$ of $R$.
4. (When the left end is injective) If $M$ has a flat presentation $0 \to K \to F \to M \to 0$ in which $K$ is flat too, then $\operatorname{Tor}_1^R(i_M, \varphi) : \operatorname{Tor}_1^R(M, N') \to \operatorname{Tor}_1^R(M, N)$ is injective for every injective $R$-homomorphism $\varphi : N' \to N$. Hence in this case the sequence of (1)(ii) remains exact when $0$ is attached at its left end. Such a presentation exists in the following two cases.
   - (i) $R$ is a principal ideal domain. $M$ may be any module.
   - (ii) $M \cong R/aR$, where $a \in R$ is an element such that $0$ is the only $r \in R$ with $ra = 0$.
5. (When the left end is not injective) If $R = \mathbb{Z}_4$, $I = \{[0], [2]\}$ and $\varphi : I \to R$ is the inclusion function, then $\operatorname{Tor}_1^R(R/I, I)$ has $2$ elements and $\operatorname{Tor}_1^R(R/I, R)$ is a zero module. Hence $\operatorname{Tor}_1^R(i_{R/I}, \varphi)$ is not injective.
:::

## 직관

[[right-exactness-of-tensor-product|텐서곱의 오른쪽 완전성]]은 짧은 완전열에 $M$을 텐서곱하면 오른쪽 세 항이 완전하다고 말합니다. 왼쪽 끝 $M \otimes_R N' \to M \otimes_R N$은 단사가 아닐 수 있습니다. (1)은 이 준동형의 핵이 정확히 연결 준동형 $\delta_M$의 상이라고 말합니다. 곧 $M \otimes_R N'$의 원소가 $M \otimes_R N$에서 $0$이 되었다면, 그 까닭은 $\operatorname{Tor}_1^R(M, N'')$에 있습니다.

그래서 $N'$과 $N$을 자세히 몰라도 $\operatorname{Tor}_1^R(M, N'')$이 영가군이라는 것만 알면 $M \otimes_R N' \to M \otimes_R N$은 단사입니다. 평탄 가군은 모든 단사 준동형을 단사로 두는 가군이므로, $\operatorname{Tor}_1^R(M, -)$이 늘 영가군인 가군과 같다는 (3)이 자연스럽게 나옵니다. (3)의 (iv)는 [[ideal-criterion-for-flatness|평탄성의 아이디얼 판정]]을 Tor₁의 말로 옮긴 것입니다.

완전열의 왼쪽 끝은 다시 단사가 아닐 수 있습니다. 주 아이디얼 정역에서는 늘 단사이지만 (5)의 $\mathbb{Z}_4$에서는 그렇지 않습니다. 이 어긋남을 메우는 다음 항을 $\operatorname{Tor}_2$라 부르며, 이 항목에서는 다루지 않습니다.

## 증명

:::idea
$M$의 평탄 표시에 짧은 완전열을 텐서곱하면 뱀 그림이 된다. 세로 사상의 핵은 $\operatorname{Tor}_\varepsilon$이고 여핵은 $M$과의 텐서곱이므로 여섯 항의 완전열은 [[snake-lemma|뱀 보조정리]] 그대로이다. 평탄성의 판정에서는 $R/I$의 표시 $0 \to I \to R \to R/I \to 0$을 쓴다.
:::

:::hint
$K \otimes_R N \to F \otimes_R N$의 여핵이 $M \otimes_R N$인 까닭은 무엇인가?
:::

:::hint
$\operatorname{Tor}_1^R(M, R/I)$를 $M$의 표시로 계산하지 말고, 두 자리를 바꾸어 $R/I$의 표시로 계산해 보라.
:::

:::proof
**(1)** (i), (ii). 다음 그림을 보자.
$$
\begin{array}{ccccc}
K {\otimes_R} N' & \!\!\to\!\! & K {\otimes_R} N & \!\!\to\!\! & K {\otimes_R} N'' \\
\Big\downarrow{\scriptstyle \lambda'} & & \Big\downarrow{\scriptstyle \lambda} & & \Big\downarrow{\scriptstyle \lambda''} \\
F {\otimes_R} N' & \!\!\to\!\! & F {\otimes_R} N & \!\!\to\!\! & F {\otimes_R} N''
\end{array}
$$
세로 사상은 $\lambda' = j \otimes i_{N'}$, $\lambda = j \otimes i_N$, $\lambda'' = j \otimes i_{N''}$이고, 가로 사상은 $\varphi$와 $\psi$의 왼쪽에 $i_K$나 $i_F$를 텐서곱한 것이다. 준동형의 텐서곱의 (2)에 의해 두 네모는 가환이다. 텐서곱의 오른쪽 완전성의 (1)에 의해 두 행은 가운데에서 완전하고 윗줄의 오른쪽 사상은 전사이다. $F$가 평탄하므로 $i_F \otimes \varphi$는 단사이다. 따라서 이것은 뱀 그림이다. 그 뱀 준동형을 $\delta : \operatorname{Ker} \lambda'' \to \operatorname{Coker} \lambda'$이라 하자.

세로 사상의 핵은 차례로 $\operatorname{Tor}_\varepsilon(N')$, $\operatorname{Tor}_\varepsilon(N)$, $\operatorname{Tor}_\varepsilon(N'')$이고, 윗줄이 이들 사이에 유도하는 준동형은 $\operatorname{Tor}_\varepsilon(\varphi)$와 $\operatorname{Tor}_\varepsilon(\psi)$이다. $K \otimes_R N' \to F \otimes_R N' \to M \otimes_R N' \to 0$은 완전하므로 뱀 보조정리의 (1)의 (iii)에 의해 $a'(v + \operatorname{Ran} \lambda') = (p \otimes i_{N'})(v)$인 동형사상 $a' : \operatorname{Coker} \lambda' \to M \otimes_R N'$이 있고, 같은 까닭으로 $a(z + \operatorname{Ran} \lambda) = (p \otimes i_N)(z)$인 동형사상 $a : \operatorname{Coker} \lambda \to M \otimes_R N$이 있다. (i)의 쌍 $(w, v)$는 정확히 $t$의 $\delta$-쌍이므로 뱀 보조정리의 (3)에 의해 쌍이 있고, 모든 쌍에서 $a'(\delta(t)) = (p \otimes i_{N'})(v)$이다. 곧 $\delta_\varepsilon = a' \circ \delta$이고 (i)이 성립한다.

$\operatorname{Tor}_\varepsilon(N)$과 $\operatorname{Tor}_\varepsilon(N'')$에서 완전한 것은 뱀 보조정리의 (4)의 (i), (ii)와 $a'$이 단사라는 것에서 나온다. $i_F \otimes \varphi$가 유도하는 준동형을 $\bar{h} : \operatorname{Coker} \lambda' \to \operatorname{Coker} \lambda$라 하면 모든 $v \in F \otimes_R N'$에서
$$
\begin{aligned}
&a\bigl(\bar{h}(v + \operatorname{Ran} \lambda')\bigr) \\
&\quad = (p \otimes i_N)\bigl((i_F \otimes \varphi)(v)\bigr) \\
&\quad = (i_M \otimes \varphi)\bigl((p \otimes i_{N'})(v)\bigr)
\end{aligned}
$$
이므로 $a \circ \bar{h} = (i_M \otimes \varphi) \circ a'$이다. 뱀 보조정리의 (4)의 (iii)에 의해
$$
\begin{aligned}
\operatorname{Ran} \delta_\varepsilon &= a'(\operatorname{Ran} \delta) = a'(\operatorname{Ker} \bar{h}) \\
&= \operatorname{Ker}(i_M \otimes \varphi)
\end{aligned}
$$
이다. 나머지 두 자리에서 완전한 것은 텐서곱의 오른쪽 완전성의 (1)이다. $\varepsilon = \varepsilon_M$이면 $\operatorname{Tor}_{\varepsilon_M}(N) = \operatorname{Tor}_1^R(M, N)$이고, 첫째 꼬임곱 Tor₁의 (4)에서 $(i_M)_K$가 항등함수이므로 $\operatorname{Tor}_{\varepsilon_M}(\varphi) = \operatorname{Tor}_1^R(i_M, \varphi)$이다. $\psi$도 같다.

(iii) 먼저 $h : F \to F_1$이 $p_1 \circ h = u \circ p$인 $R$-준동형일 때를 본다. $h_K : K \to K_1$이 $j_1 \circ h_K = h \circ j$인 $R$-준동형이고 $(w, v)$가 $t$의 (i)의 쌍이라 하자. $w_1 = (h_K \otimes i_N)(w)$, $v_1 = (h \otimes i_{N'})(v)$로 두면
$$
\begin{aligned}
(i_{K_1} \otimes \psi)(w_1) &= (h_K \otimes i_{N''})(t), \\
(j_1 \otimes i_N)(w_1) &= (h \otimes i_N)\bigl((j \otimes i_N)(w)\bigr) \\
&= (h \otimes i_N)\bigl((i_F \otimes \varphi)(v)\bigr) \\
&= (i_{F_1} \otimes \varphi)(v_1)
\end{aligned}
$$
이다. 첫째 꼬임곱 Tor₁의 (3)의 (ii)에 의해 $(h_K \otimes i_{N''})(t) = u^{N''}_{\varepsilon,\varepsilon_1}(t)$이므로 $(w_1, v_1)$은 $u^{N''}_{\varepsilon,\varepsilon_1}(t)$의 $\varepsilon_1$에 대한 쌍이다. 따라서
$$
\begin{aligned}
&\delta_{\varepsilon_1}\bigl(u^{N''}_{\varepsilon,\varepsilon_1}(t)\bigr) = (p_1 \otimes i_{N'})(v_1) \\
&\quad = (u \otimes i_{N'})\bigl((p \otimes i_{N'})(v)\bigr) \\
&\quad = (u \otimes i_{N'})(\delta_\varepsilon(t))
\end{aligned}
$$
이다. 일반의 경우에는 첫째 꼬임곱 Tor₁의 (3)의 (iii)의 $M_1$의 평탄 표시 $\varepsilon''$을 잡는다. $\varepsilon$에서 $\varepsilon''$으로는 $u$에 대한, $\varepsilon_1$에서 $\varepsilon''$으로는 $i_{M_1}$에 대한 올림이 있으므로, $A = u^{N''}_{\varepsilon,\varepsilon''}$, $B = (i_{M_1})^{N''}_{\varepsilon_1,\varepsilon''}$로 두면 $\delta_{\varepsilon''} \circ A = (u \otimes i_{N'}) \circ \delta_\varepsilon$이고 $\delta_{\varepsilon''} \circ B = \delta_{\varepsilon_1}$이다. 같은 항목의 (3)의 (iv)에 의해 $A = B \circ u^{N''}_{\varepsilon,\varepsilon_1}$이므로
$$
\begin{aligned}
\delta_{\varepsilon_1} \circ u^{N''}_{\varepsilon,\varepsilon_1} &= \delta_{\varepsilon''} \circ B \circ u^{N''}_{\varepsilon,\varepsilon_1} \\
&= \delta_{\varepsilon''} \circ A = (u \otimes i_{N'}) \circ \delta_\varepsilon
\end{aligned}
$$
이다. "특히"의 첫째 식은 $\varepsilon = \varepsilon_M$, $\varepsilon_1 = \varepsilon_{M_1}$로 둔 것이다. $u_\sharp$이 올림이므로 $u^{N''}_{\varepsilon_M,\varepsilon_{M_1}} = \operatorname{Tor}_1^R(u, i_{N''})$이기 때문이다. 둘째 식은 $u = i_M$으로 두고 $\varepsilon_M$과 $\varepsilon$에 쓴 것이다.

(iv) $(w, v)$가 $t \in \operatorname{Tor}_\varepsilon(N'')$의 쌍이면 $w_2 = (i_K \otimes \theta)(w)$, $v_2 = (i_F \otimes \theta')(v)$에서
$$
\begin{aligned}
(i_K \otimes \psi_1)(w_2) &= (i_K \otimes \theta'')(t), \\
(j \otimes i_P)(w_2) &= (i_F \otimes \theta)\bigl((i_F \otimes \varphi)(v)\bigr) \\
&= (i_F \otimes \varphi_1)(v_2)
\end{aligned}
$$
이므로 $(w_2, v_2)$는 $\operatorname{Tor}_\varepsilon(\theta'')(t)$의 쌍이다. $(p \otimes i_{P'})(v_2) = (i_M \otimes \theta')\bigl((p \otimes i_{N'})(v)\bigr)$이므로 등식이 성립한다.

**(2)** (1)의 (ii)를 $L$과 이 짧은 완전열에 쓰면
$$
\begin{aligned}
&\operatorname{Tor}_1^R(L, M') \to \operatorname{Tor}_1^R(L, M) \\
&\ \to \operatorname{Tor}_1^R(L, M'') \xrightarrow{\ \delta_L\ } L \otimes_R M' \\
&\ \to L \otimes_R M \to L \otimes_R M'' \to 0
\end{aligned}
$$
은 완전하다. 첫째 꼬임곱 Tor₁의 (4)의 (iii)에 의해 동형사상 $\sigma_{M',L}$, $\sigma_{M,L}$, $\sigma_{M'',L}$은 $\operatorname{Tor}_1^R(\alpha, i_L)$을 $\operatorname{Tor}_1^R(i_L, \alpha)$로, $\operatorname{Tor}_1^R(\beta, i_L)$을 $\operatorname{Tor}_1^R(i_L, \beta)$로 옮긴다. 텐서곱의 교환과 결합의 (1)에 의해 동형사상 $c_{L,M'}$, $c_{L,M}$, $c_{L,M''}$은 $i_L \otimes \alpha$를 $\alpha \otimes i_L$로, $i_L \otimes \beta$를 $\beta \otimes i_L$로 옮긴다. $\delta'_L$의 정의에 의해 여섯 항의 동형사상이 모든 화살표와 맞으므로, 가군의 완전열과 짧은 완전열의 (5)에 의해 (2)의 열도 완전하다.

$\chi : L \to L_1$이면 첫째 꼬임곱 Tor₁의 (4)의 (iii), (1)의 (iii), $c$의 자연성을 차례로 써서
$$
\begin{aligned}
&\delta'_{L_1} \circ \operatorname{Tor}_1^R(i_{M''}, \chi) \\
&\quad = c_{L_1,M'} \circ \delta_{L_1} \circ \operatorname{Tor}_1^R(\chi, i_{M''}) \circ \sigma_{M'',L} \\
&\quad = c_{L_1,M'} \circ (\chi \otimes i_{M'}) \circ \delta_L \circ \sigma_{M'',L} \\
&\quad = (i_{M'} \otimes \chi) \circ \delta'_L
\end{aligned}
$$
을 얻는다.

**(3)** (i)이면 (iii)이다. $\operatorname{Tor}_1^R(N, M) = \operatorname{Ker}(j_N \otimes i_M)$이고 $j_N : K_N \to R^{(N)}$은 단사이다. $M$이 평탄하면 $j_N \otimes i_M$은 단사이므로 핵은 영가군이다.

(iii)이면 (ii)이다. 첫째 꼬임곱 Tor₁의 (2)에 의해 $\operatorname{Tor}_1^R(M, N) \cong \operatorname{Tor}_1^R(N, M)$이다.

(ii)이면 (iv)이다. $N = R/I$로 둔다.

(iv)이면 (i)이다. $I$가 유한생성 아이디얼이고 $k_I : I \to R$가 포함 함수라 하자. $R$는 평탄하므로 가군의 완전열과 짧은 완전열의 (4)의 (i)에 의해 $0 \to I \xrightarrow{k_I} R \to R/I \to 0$은 $R/I$의 평탄 표시이다. 첫째 꼬임곱 Tor₁의 (1)과 (2)에 의해
$$
\begin{aligned}
\operatorname{Ker}(k_I \otimes i_M) &\cong \operatorname{Tor}_1^R(R/I, M) \\
&\cong \operatorname{Tor}_1^R(M, R/I)
\end{aligned}
$$
이고 이것은 영가군이다. 따라서 모든 유한생성 아이디얼 $I$에서 $k_I \otimes i_M$은 단사이고, 평탄성의 아이디얼 판정의 (2)의 (iii)에서 (i)로 가면 $M$은 평탄하다.

**(4)** $\varepsilon : 0 \to K \to F \to M \to 0$이 $K$가 평탄한 평탄 표시이고 $\varphi : N' \to N$이 단사라 하자. $i_K \otimes \varphi$는 단사이므로 그 제한 $\operatorname{Tor}_\varepsilon(\varphi)$도 단사이다. 첫째 꼬임곱 Tor₁의 (4)의 (iv)에 의해 $c_\varepsilon \circ \operatorname{Tor}_1^R(i_M, \varphi) = \operatorname{Tor}_\varepsilon(\varphi) \circ c_\varepsilon$이고 두 $c_\varepsilon$은 동형사상이므로 $\operatorname{Tor}_1^R(i_M, \varphi)$는 단사이다.

(i) 표준 표시에서 $R^{(M)}$은 평탄하고 $K_M$은 그 부분가군이다. [[flat-modules-over-special-rings|국소환과 주 아이디얼 정역 위의 평탄 가군]]의 (4)에 의해 $K_M$은 평탄하다.

(ii) $0 \to aR \to R \to R/aR \to 0$은 $R/aR$의 평탄 표시이고, $R/aR \cong M$과 합성하면 $M$의 평탄 표시이다. 모든 $r$를 $ra$로 보내는 $R$-준동형 $R \to aR$는 전사이고 가정에 의해 단사이므로 $aR \cong R$이고, 평탄 가군의 (2)와 (3)에 의해 $aR$는 평탄하다.

**(5)** $R$는 평탄하므로 (3)에 의해 $\operatorname{Tor}_1^R(R/I, R)$은 영가군이다. $0 \to I \xrightarrow{\varphi} R \to R/I \to 0$은 $R/I$의 평탄 표시이므로 첫째 꼬임곱 Tor₁의 (1)에 의해 $\operatorname{Tor}_1^R(R/I, I) \cong \operatorname{Ker}(\varphi \otimes i_I : I \otimes_R I \to R \otimes_R I)$이다. $I$의 원소는 모두 $r[2]$ 꼴이므로 $I \otimes_R I$의 모든 원소는 $r\,([2] \otimes [2])$ 꼴이고, $R \otimes_R I$에서
$$
[2] \otimes [2] = [1] \otimes [2][2] = [1] \otimes [0] = 0
$$
이다. 따라서 $\varphi \otimes i_I$는 영 준동형이고 핵은 $I \otimes_R I$ 전체이다. $I = R[2]$이고 $\operatorname{Ann}_R([2]) = I$이므로 [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 (3)에 의해 $I \cong R/I$이다. 준동형의 텐서곱의 (5)와 [[tensor-product-with-a-quotient-ring|R/I 와의 텐서곱]]의 (4)에 의해 $I \otimes_R I \cong R/I \otimes_R R/I \cong R/I$이고 원소는 $2$개이다. 원소가 $2$개인 가군에서 영가군으로 가는 함수는 단사가 아니다.
:::

## 예시와 반례

:::example[여섯 항을 모두 계산하기]
$\mathbb{Z}$-가군의 짧은 완전열 $0 \to \mathbb{Z} \xrightarrow{\varphi} \mathbb{Z} \xrightarrow{\psi} \mathbb{Z}_6 \to 0$에서 $\varphi(x) = 6x$, $\psi(x) = [x]$라 하고 $M = \mathbb{Z}_4$로 둡시다. $\mathbb{Z}$는 평탄하므로 (3)에 의해 $\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}_4, \mathbb{Z})$는 영가군이고, $\mathbb{Z}_4 \otimes_{\mathbb{Z}} \mathbb{Z} \cong \mathbb{Z}_4$입니다. 완전열은
$$
\begin{aligned}
0 &\to 0 \to \operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}_4, \mathbb{Z}_6) \\
&\to \mathbb{Z}_4 \xrightarrow{\ 6\ } \mathbb{Z}_4 \to \mathbb{Z}_4 \otimes_{\mathbb{Z}} \mathbb{Z}_6 \to 0
\end{aligned}
$$
이 됩니다. 가운데 화살표는 $[x]$를 $[6x] = [2x]$로 보냅니다. 따라서 $\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}_4, \mathbb{Z}_6)$은 핵 $\{[0], [2]\}$와 동형이고, $\mathbb{Z}_4 \otimes_{\mathbb{Z}} \mathbb{Z}_6$은 $\mathbb{Z}_4$를 상 $\{[0], [2]\}$로 나눈 몫과 동형입니다. 둘 다 원소가 $2$개입니다.
:::

:::example[단사가 아닌 까닭을 연결 준동형으로 찾기]
$\mathbb{Z}$-가군의 짧은 완전열 $0 \to \mathbb{Z}_2 \xrightarrow{\varphi} \mathbb{Z}_4 \xrightarrow{\psi} \mathbb{Z}_2 \to 0$에서 $\varphi([x]) = [2x]$, $\psi([x]) = [x]$라 하고 $M = \mathbb{Z}_2$로 둡시다. $M \otimes_{\mathbb{Z}} \mathbb{Z}_2 \to M \otimes_{\mathbb{Z}} \mathbb{Z}_4$는 $[1] \otimes [1]$을 $[1] \otimes [2] = [2] \otimes [1] = 0$으로 보냅니다. (1)에 의해 $[1] \otimes [1]$은 $\delta_\varepsilon$의 값입니다.

표시 $\varepsilon : 0 \to 2\mathbb{Z} \to \mathbb{Z} \to \mathbb{Z}_2 \to 0$으로 확인해 봅시다. $t = 2 \otimes [1] \in 2\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2$는 $\operatorname{Tor}_\varepsilon(\mathbb{Z}_2)$의 원소입니다. $w = 2 \otimes [1] \in 2\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_4$로 끌어올리면, $\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_4$에서 $2 \otimes [1] = 1 \otimes [2]$이고 이것은 $v = 1 \otimes [1] \in \mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2$의 상입니다. $v$를 $M \otimes_{\mathbb{Z}} \mathbb{Z}_2$로 내리면 $\delta_\varepsilon(t) = [1] \otimes [1]$입니다.
:::

:::counterexample[$\operatorname{Tor}_1^R(M, N)$이 영가군인 $N$이 하나 있다고 평탄하지는 않다]
$M = \mathbb{Z}_2$이고 $N = \mathbb{Z}_3$이면 $2M = \{[0]\}$이고 $3N = \{[0]\}$입니다. 첫째 꼬임곱 Tor₁의 (6)에 의해 $\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}_2, \mathbb{Z}_3)$의 원소 $t$는 $t = 3t - 2t = 0$이므로 이 가군은 영가군입니다. 그러나 $\mathbb{Z}_2$는 평탄 가군의 (9)에 의해 평탄하지 않습니다. (3)에서 $N$이나 $I$를 모두 살펴야 하는 까닭입니다. 여기서는 $I = 2\mathbb{Z}$일 때 $\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}_2, \mathbb{Z}/2\mathbb{Z})$가 영가군이 아닙니다. 이 가군은 $2\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2 \to \mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2$의 핵과 동형인데, 왼쪽은 $\mathbb{Z}_2$와 동형이고 $2 \otimes [1]$은 $1 \otimes [2] = 0$으로 가기 때문입니다.
:::

## 확인 질문

:::check[짧은 완전열 $0 \to M' \to M \to M'' \to 0$에서 $M'$과 $M''$이 평탄하면 $M$도 평탄한 것을 (2)와 (3)으로 보이면?]
$L$이 $R$-가군이면 (2)의 완전열에서 $\operatorname{Tor}_1^R(M', L) \to \operatorname{Tor}_1^R(M, L) \to \operatorname{Tor}_1^R(M'', L)$은 가운데에서 완전합니다. (3)에 의해 양쪽 항이 영가군이므로 가운데 항은 둘째 화살표의 핵 전체이고, 그 핵은 첫째 화살표의 상 $\{0\}$입니다. 모든 $L$에서 $\operatorname{Tor}_1^R(M, L)$이 영가군이므로 (3)에 의해 $M$은 평탄합니다.
:::

:::check[$N''$이 평탄하면 (1)의 완전열은 어떻게 되는가?]
(3)에 의해 $\operatorname{Tor}_1^R(M, N'')$이 영가군입니다. 따라서 $\delta_M$은 영 준동형이고 $M \otimes_R N' \to M \otimes_R N$은 단사입니다. $M$이 평탄하지 않아도 그렇습니다. 또 $\operatorname{Tor}_1^R(M, N') \to \operatorname{Tor}_1^R(M, N)$은 전사가 됩니다.
:::
