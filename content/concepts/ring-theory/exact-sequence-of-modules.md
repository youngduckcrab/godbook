---
title: 가군의 완전열과 짧은 완전열
title_en: Exact Sequences of Modules
aliases: [완전열, 짧은 완전열, 완전하다, 가군의 완전열, exact sequence, short exact sequence]
kind: definition
field: ring-theory
msc: ["18G35"]
level: undergrad
summary: "R-준동형 φ : M′ → M, ψ : M → M″ 에서 Ran φ = Ker ψ 이면 M 에서 완전하다고 한다. 0 → M′ → M → M″ → 0 이 완전한 것을 짧은 완전열이라 하고, 이것은 φ 가 단사, ψ 가 전사, Ran φ = Ker ψ 라는 것과 같으며 그때 M/Ran φ ≅ M″ 이다. 영가군을 낀 완전열, 부분가군과 몫가군의 짧은 완전열, 동형사상으로 옮기기, M → M ⊕ M → M 의 짧은 완전열을 정리한다."
requires: [function, function-composition, injective-surjective-bijective, inverse-function, module, submodule, module-homomorphism, module-homomorphism-examples, kernel-and-image-of-module-homomorphism, quotient-module, first-isomorphism-theorem-for-modules, direct-sum-of-modules, integers-modulo-n]
sources:
  - ref: stacks-project-homology
    loc: "Abelian categories 절(Section 00ZX), Definition 010E, homology.tex:715–743"
    checked: original
    note: "출처는 가법 범주에서 이웃한 두 화살표의 합성이 모두 0 인 열을 complex 라 하고, 아벨 범주에서 Im(x → y) = Ker(y → z) 이면 y 에서 완전하다고 하며, complex 이면서 모든 자리(유한 열 x_1 → ⋯ → x_n 이면 1 < i < n 인 x_i)에서 완전한 열을 완전열(exact sequence)이라 하고, 0 → A → B → C → 0 꼴의 완전한 complex 를 짧은 완전열이라 부른다. 끝이 한쪽으로 무한한 열에도 같은 뜻을 준다(715–743). 이 항목은 아벨 범주 대신 R-가군과 R-준동형에서, 길이가 3 이상인 유한 열만 정의한다. 출처가 완전열의 정의에 넣는 조건(합성이 0)은 이 항목에서 Ran φ = Ker ψ 의 따름인 (2)이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "3.2 절, Definition 3.2.1, Theorem 3.2.1, Theorem 3.2.2, Definition 3.2.3, Theorem 3.2.3, Theorem 3.2.4, Theorem 3.2.5, pp. 38–40; 3.1 절, Example 3.1.16, p. 36"
    checked: original
    note: "출처는 아벨군과 준동형의 열 A_1 → A_2 → A_3 에서 Im ϕ = Ker ψ 이면 A_2 에서 완전하다고 정의하고(Definition 3.2.1, p. 38), A_1 → A_2 → 0 이 완전한 것은 ϕ 가 전사일 때(Theorem 3.2.1), 0 → A_1 → A_2 가 완전한 것은 ϕ 가 단사일 때(Theorem 3.2.2)라고 하며, 0 → A_1 → A_2 → 0 이 완전하면 ϕ 가 동형사상이라고 적는다. 이 항목의 (1)이다. Definition 3.2.3(p. 39)은 0 → A_1 → A_2 → A_3 → 0 꼴의 완전열을 짧은 완전열이라 부르고, Theorem 3.2.3 은 그때 A_2/ϕ(A_1) ≅ A_3 이고 거꾸로 A 의 부분군 K 와 전사 준동형 A → B 의 핵이 K 이면 0 → K → A → B → 0 이 완전하다고 진술하며 증명을 독자에게 남긴다. 이 항목의 (3), (4)이다. Theorem 3.2.4(p. 39)는 완전열 A_1 → A_2 → A_3 → A_4 에서 첫 사상이 전사라는 것, 셋째 사상이 단사라는 것, 가운데 사상이 영 준동형이라는 것이 동치라고 진술한다. ψ 가 영 준동형일 때 φ 가 무엇인지 묻는 확인 질문에서 φ 가 전사라는 부분이 그 첫째와 셋째의 동치와 같은 발상이다. Theorem 3.2.5 의 증명(p. 40)은 짧은 완전열 0 → A_1 → A_1 ⊕ A_3 → A_3 → 0 을 쓴다. 반례 '양 끝이 같은데 가운데가 동형이 아닌 두 짧은 완전열' 의 두 가운데 가군 Z4 와 Z2 ⊕ Z2 는 출처 Example 3.1.16(p. 36)이 위수 4 인 서로 다른 두 군으로 드는 것과 같다."
  - ref: robins-algebraic-topology
    loc: "Homological algebra 소절, arxiv_version.tex:505–514"
    checked: original
    note: "출처는 k ≥ 1 에서 im d_{k+1} = ker d_k 인 사슬 복합체를 'exact' 라 하고(505–507), 아벨군의 짧은 완전열 0 → A → B → C → 0 에서 완전성은 f 가 단사이고 g 가 전사라는 뜻이며 g 가 동형 C ≈ B/f(A) 를 유도한다고 적는다(510–514). 이 항목의 (3)이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 연결 준동형의 정의와 완전성 증명 통독, 출처 쪽수 대조"
updated: 2026-12-17
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이라 하자. $R$-가군, 영가군(원소가 하나인 $R$-가군)은 가군의 것이고, $R$-준동형, 동형사상, 영 준동형, 항등함수 $i_M$은 [[module-homomorphism|가군 준동형]]의 것, $\operatorname{Ker}$와 $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것, 몫가군 $M/N$과 표준 준동형 $\pi_N$은 [[quotient-module|몫가군]]의 것, 직합 $M \oplus M'$과 그 원소 $(x, y)$는 [[direct-sum-of-modules|가군의 유한 직합]]의 것이다.

**완전하다.** $M'$, $M$, $M''$이 $R$-가군이고 $\varphi : M' \to M$, $\psi : M \to M''$이 $R$-준동형일 때 이 둘을
$$
M' \xrightarrow{\ \varphi\ } M \xrightarrow{\ \psi\ } M''
$$
으로 쓰고, $\operatorname{Ran} \varphi = \operatorname{Ker} \psi$이면 이것이 **$M$에서 완전하다**(exact at $M$)고 한다.

**완전열.** $n$이 $3$ 이상인 정수이고, $1 \le k \le n$인 $k$마다 $R$-가군 $M_k$가, $1 \le k \le n - 1$인 $k$마다 $R$-준동형 $\varphi_k : M_k \to M_{k+1}$이 정해져 있다고 하자. 이것을 $M_1 \to M_2 \to \cdots \to M_n$으로 쓰고, $2 \le k \le n - 1$인 모든 $k$에서 $M_{k-1} \to M_k \to M_{k+1}$이 $M_k$에서 완전하면 이 열이 **완전하다**고 하거나 **완전열**(exact sequence)이라 한다. 이런 그림에서 $0$은 영가군을 뜻하고, 영가군에서 나가는 화살표는 영 준동형, 영가군으로 들어가는 화살표는 값이 영원뿐인 함수를 뜻한다(이름을 붙이지 않는다). 완전열
$$
0 \to M' \xrightarrow{\ \varphi\ } M \xrightarrow{\ \psi\ } M'' \to 0
$$
을 **짧은 완전열**(short exact sequence)이라 한다.

다음이 성립한다. $\varphi : M' \to M$과 $\psi : M \to M''$은 $R$-준동형이다.

1. (영가군을 낀 완전열) $Z$, $Z'$이 영가군이라 하자. 영가군에서 $M$으로의 $R$-준동형은 영 준동형 하나뿐이고, $M$에서 영가군으로의 함수는 하나뿐이며 $R$-준동형이다.
   - (i) $Z \to M' \xrightarrow{\varphi} M$이 $M'$에서 완전한 것은 정확히 $\varphi$가 [[injective-surjective-bijective|단사]]일 때이다.
   - (ii) $M' \xrightarrow{\varphi} M \to Z$가 $M$에서 완전한 것은 정확히 $\varphi$가 전사일 때이다.
   - (iii) $Z \to M' \xrightarrow{\varphi} M \to Z'$이 완전한 것은 정확히 $\varphi$가 동형사상일 때이다.
   - (iv) $Z \to M \to Z'$이 $M$에서 완전한 것은 정확히 $M$이 영가군일 때이다.
2. (합성) $\psi \circ \varphi$가 영 준동형인 것은 정확히 $\operatorname{Ran} \varphi \subseteq \operatorname{Ker} \psi$일 때이다. 따라서 $M' \xrightarrow{\varphi} M \xrightarrow{\psi} M''$이 $M$에서 완전하면 $\psi \circ \varphi$는 영 준동형이다.
3. (짧은 완전열의 판정) $0 \to M' \xrightarrow{\varphi} M \xrightarrow{\psi} M'' \to 0$이 짧은 완전열인 것은 정확히 $\varphi$가 단사이고 $\psi$가 전사이며 $\operatorname{Ran} \varphi = \operatorname{Ker} \psi$일 때이다. 그때
   - (i) 함수 $M/\operatorname{Ran} \varphi \to M''$으로서 모든 $x \in M$에서 $x + \operatorname{Ran} \varphi$를 $\psi(x)$로 보내는 것이 정확히 하나 있고, 그것은 동형사상이다. 따라서 $M/\operatorname{Ran} \varphi \cong M''$이다.
   - (ii) $M' \cong \operatorname{Ran} \varphi$이다.
4. (부분가군과 몫가군)
   - (i) $N$이 $M$의 부분가군이고 $\iota : N \to M$이 포함 함수(모든 $x \in N$에서 $\iota(x) = x$)이면 $0 \to N \xrightarrow{\iota} M \xrightarrow{\pi_N} M/N \to 0$은 짧은 완전열이다.
   - (ii) $\psi$가 전사이고 $\iota : \operatorname{Ker} \psi \to M$이 포함 함수이면 $0 \to \operatorname{Ker} \psi \xrightarrow{\iota} M \xrightarrow{\psi} M'' \to 0$은 짧은 완전열이다.
5. (동형사상으로 옮기기) $M' \xrightarrow{\varphi} M \xrightarrow{\psi} M''$이 $M$에서 완전하고, $\alpha : N' \to M'$이 전사 $R$-준동형, $\theta : M \to N$이 동형사상, $\gamma : M'' \to N''$이 단사 $R$-준동형이면
   $$
   N' \xrightarrow{\ \theta \circ \varphi \circ \alpha\ } N \xrightarrow{\ \gamma \circ \psi \circ \theta^{-1}\ } N''
   $$
   은 $N$에서 완전하다. 특히 $0 \to M' \xrightarrow{\varphi} M \xrightarrow{\psi} M'' \to 0$이 짧은 완전열이고 $\alpha$, $\theta$, $\gamma$가 모두 동형사상이면 $0 \to N' \to N \to N'' \to 0$(화살표는 위의 두 합성)도 짧은 완전열이다.
6. ($M \oplus M$) $M$이 $R$-가군이면, 각 $x \in M$을 $(x, -x)$로 보내는 함수 $j : M \to M \oplus M$과 각 $(a, b)$를 $a + b$로 보내는 함수 $s : M \oplus M \to M$은 $R$-준동형이고 $0 \to M \xrightarrow{j} M \oplus M \xrightarrow{s} M \to 0$은 짧은 완전열이다.
:::

:::english
Let $R$ be a commutative ring with unity in the sense of the entry on modules. $R$-modules and zero modules (modules with one element) are those of that entry; $R$-homomorphisms, isomorphisms, zero homomorphisms and identity maps $i_M$ are those of the entry on module homomorphisms; $\operatorname{Ker}$ and $\operatorname{Ran}$ are those of the entry on kernels and images; quotient modules $M/N$ and the canonical homomorphism $\pi_N$ are those of the entry on quotient modules; direct sums $M \oplus M'$ and their elements $(x, y)$ are those of the entry on finite direct sums.

**Exact at a module.** For $R$-modules $M'$, $M$, $M''$ and $R$-homomorphisms $\varphi : M' \to M$, $\psi : M \to M''$, we write
$$
M' \xrightarrow{\ \varphi\ } M \xrightarrow{\ \psi\ } M''
$$
and say it is **exact at $M$** if $\operatorname{Ran} \varphi = \operatorname{Ker} \psi$.

**Exact sequences.** Let $n$ be an integer $\ge 3$, and suppose an $R$-module $M_k$ is given for each $k$ with $1 \le k \le n$ and an $R$-homomorphism $\varphi_k : M_k \to M_{k+1}$ for each $k$ with $1 \le k \le n - 1$. We write this as $M_1 \to M_2 \to \cdots \to M_n$, and call it **exact**, or an **exact sequence**, if $M_{k-1} \to M_k \to M_{k+1}$ is exact at $M_k$ for every $k$ with $2 \le k \le n - 1$. In such diagrams $0$ denotes a zero module; an arrow out of a zero module is the zero homomorphism and an arrow into a zero module is the function whose only value is the zero element (these get no names). An exact sequence
$$
0 \to M' \xrightarrow{\ \varphi\ } M \xrightarrow{\ \psi\ } M'' \to 0
$$
is called a **short exact sequence**.

The following hold, where $\varphi : M' \to M$ and $\psi : M \to M''$ are $R$-homomorphisms.

1. (Exact sequences with zero modules) Let $Z$, $Z'$ be zero modules. The only $R$-homomorphism from a zero module to $M$ is the zero homomorphism, and there is exactly one function from $M$ to a zero module, which is an $R$-homomorphism.
   - (i) $Z \to M' \xrightarrow{\varphi} M$ is exact at $M'$ exactly when $\varphi$ is injective.
   - (ii) $M' \xrightarrow{\varphi} M \to Z$ is exact at $M$ exactly when $\varphi$ is surjective.
   - (iii) $Z \to M' \xrightarrow{\varphi} M \to Z'$ is exact exactly when $\varphi$ is an isomorphism.
   - (iv) $Z \to M \to Z'$ is exact at $M$ exactly when $M$ is a zero module.
2. (Composites) $\psi \circ \varphi$ is the zero homomorphism exactly when $\operatorname{Ran} \varphi \subseteq \operatorname{Ker} \psi$. Hence if $M' \xrightarrow{\varphi} M \xrightarrow{\psi} M''$ is exact at $M$, then $\psi \circ \varphi$ is the zero homomorphism.
3. (Criterion for short exact sequences) $0 \to M' \xrightarrow{\varphi} M \xrightarrow{\psi} M'' \to 0$ is a short exact sequence exactly when $\varphi$ is injective, $\psi$ is surjective and $\operatorname{Ran} \varphi = \operatorname{Ker} \psi$. In that case
   - (i) there is exactly one function $M/\operatorname{Ran} \varphi \to M''$ sending $x + \operatorname{Ran} \varphi$ to $\psi(x)$ for all $x \in M$, and it is an isomorphism. Hence $M/\operatorname{Ran} \varphi \cong M''$.
   - (ii) $M' \cong \operatorname{Ran} \varphi$.
4. (Submodules and quotient modules)
   - (i) If $N$ is a submodule of $M$ and $\iota : N \to M$ is the inclusion ($\iota(x) = x$ for all $x \in N$), then $0 \to N \xrightarrow{\iota} M \xrightarrow{\pi_N} M/N \to 0$ is a short exact sequence.
   - (ii) If $\psi$ is surjective and $\iota : \operatorname{Ker} \psi \to M$ is the inclusion, then $0 \to \operatorname{Ker} \psi \xrightarrow{\iota} M \xrightarrow{\psi} M'' \to 0$ is a short exact sequence.
5. (Transport by isomorphisms) If $M' \xrightarrow{\varphi} M \xrightarrow{\psi} M''$ is exact at $M$, $\alpha : N' \to M'$ is a surjective $R$-homomorphism, $\theta : M \to N$ is an isomorphism and $\gamma : M'' \to N''$ is an injective $R$-homomorphism, then
   $$
   N' \xrightarrow{\ \theta \circ \varphi \circ \alpha\ } N \xrightarrow{\ \gamma \circ \psi \circ \theta^{-1}\ } N''
   $$
   is exact at $N$. In particular, if $0 \to M' \xrightarrow{\varphi} M \xrightarrow{\psi} M'' \to 0$ is a short exact sequence and $\alpha$, $\theta$, $\gamma$ are all isomorphisms, then $0 \to N' \to N \to N'' \to 0$ (with the two composites above as arrows) is also a short exact sequence.
6. ($M \oplus M$) If $M$ is an $R$-module, the functions $j : M \to M \oplus M$ sending $x$ to $(x, -x)$ and $s : M \oplus M \to M$ sending $(a, b)$ to $a + b$ are $R$-homomorphisms, and $0 \to M \xrightarrow{j} M \oplus M \xrightarrow{s} M \to 0$ is a short exact sequence.
:::

## 직관

$M$에서 완전하다는 것은 "$\psi$가 없애는 것이 정확히 $\varphi$에서 오는 것"이라는 뜻입니다. 한쪽 포함 $\operatorname{Ran} \varphi \subseteq \operatorname{Ker} \psi$는 합성이 영 준동형이라는 것이고(2), 반대쪽 포함이 더해진 조건입니다.

양 끝에 영가군을 두면 단사와 전사를 완전성으로 말할 수 있습니다(1). 그래서 짧은 완전열 $0 \to M' \to M \to M'' \to 0$은 "$M'$을 $M$ 안에 단사로 넣고, 그것으로 나눈 몫이 $M''$"이라는 한 문장으로 읽힙니다(3). 거꾸로 부분가군 $N$이 있으면 언제나 $0 \to N \to M \to M/N \to 0$이 생깁니다(4).

짧은 완전열의 양 끝 $M'$, $M''$만으로는 가운데 $M$이 동형인 것까지도 정해지지 않을 수 있습니다(아래 반례).

## 증명

:::idea
모두 정의를 풀어 쓰는 것이다. 영가군에서 나가는 준동형의 상은 $\{0\}$이고, 영가군으로 가는 준동형의 핵은 정의역 전체이다. (3)의 동형은 [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (3)이다.
:::

:::hint
(5)에서는 $\alpha$가 전사이므로 $\operatorname{Ran}(\theta \circ \varphi \circ \alpha) = \theta(\operatorname{Ran} \varphi)$이고, $\gamma$가 단사이므로 $\operatorname{Ker}(\gamma \circ \psi \circ \theta^{-1}) = \theta(\operatorname{Ker} \psi)$임을 보인다.
:::

:::proof
**1의 증명.** 영가군 $Z = \{0_Z\}$에서 $M$으로의 $R$-준동형 $\chi$는 [[module-homomorphism|가군 준동형]]의 (1)에 의해 $\chi(0_Z) = 0_M$이므로 영 준동형이다. 영가군 $Z'$으로의 함수는 모든 값이 $0_{Z'}$인 것 하나뿐이고, 이것은 가군 준동형의 (3)의 영 준동형이다. 그러므로 영가군에서 나가는 준동형의 상은 $\{0_M\}$이고, 영가군으로 가는 준동형의 핵은 정의역 전체이다. (i) 정의에 의해 $Z \to M' \xrightarrow{\varphi} M$이 $M'$에서 완전한 것은 $\{0_{M'}\} = \operatorname{Ker} \varphi$일 때이고, [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (3)에 의해 이것은 $\varphi$가 단사일 때이다. (ii) $M' \xrightarrow{\varphi} M \to Z$가 $M$에서 완전한 것은 $\operatorname{Ran} \varphi = M$일 때이고, 같은 (3)에 의해 이것은 $\varphi$가 전사일 때이다. (iii) 정의에 의해 이 열이 완전한 것은 $M'$과 $M$ 두 곳에서 완전할 때이므로, (i), (ii)에 의해 $\varphi$가 단사이고 전사일 때이다. 가군 준동형의 정의에 의해 이것은 $\varphi$가 동형사상일 때이다. (iv) 완전한 것은 $\{0_M\} = M$일 때이다.

**2의 증명.** $\psi \circ \varphi$가 영 준동형인 것은 모든 $x \in M'$에서 $\psi(\varphi(x)) = 0$, 곧 $\varphi(x) \in \operatorname{Ker} \psi$일 때이고, 이것은 $\operatorname{Ran} \varphi \subseteq \operatorname{Ker} \psi$와 같다. 완전하면 $\operatorname{Ran} \varphi = \operatorname{Ker} \psi$이므로 앞 문장의 조건이 성립한다.

**3의 증명.** 정의에 의해 짧은 완전열인 것은 $M'$, $M$, $M''$ 세 곳에서 완전할 때이고, (1)의 (i), (ii)에 의해 $M'$과 $M''$에서 완전한 것은 각각 $\varphi$가 단사, $\psi$가 전사일 때이며, $M$에서 완전한 것은 정의에 의해 $\operatorname{Ran} \varphi = \operatorname{Ker} \psi$일 때이다. (i) $\operatorname{Ker} \psi = \operatorname{Ran} \varphi$이고 $\psi$가 전사이므로, [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (3)이 그런 함수가 정확히 하나 있고 동형사상이라는 것을 준다. (ii) [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (6)의 (i)이다.

**4의 증명.** (i) $\iota$는 [[module-homomorphism|가군 준동형]]의 (5)의 (i)에 의해 단사인 $R$-준동형이고 $\operatorname{Ran} \iota = N$이다. [[quotient-module|몫가군]]의 (3)에 의해 $\pi_N$은 전사이고 $\operatorname{Ker} \pi_N = N$이다. (3)에 의해 짧은 완전열이다. (ii) 핵과 상의 (1)에 의해 $\operatorname{Ker} \psi$는 부분가군이고, $\iota$는 (i)과 같이 단사인 $R$-준동형으로서 $\operatorname{Ran} \iota = \operatorname{Ker} \psi$이다. (3)에 의해 짧은 완전열이다.

**5의 증명.** 두 합성은 가군 준동형의 (3), (4)의 (i)에 의해 $R$-준동형이다. $\alpha$가 전사이므로 $\operatorname{Ran}(\varphi \circ \alpha) = \operatorname{Ran} \varphi$이고, 따라서 $\operatorname{Ran}(\theta \circ \varphi \circ \alpha) = \theta(\operatorname{Ran} \varphi)$이다. 한편 $y \in N$에 대하여 $\gamma(\psi(\theta^{-1}(y))) = 0$인 것은 $\gamma$가 단사이고 $\gamma(0) = 0$이므로 $\psi(\theta^{-1}(y)) = 0$, 곧 $\theta^{-1}(y) \in \operatorname{Ker} \psi$일 때이고, $\theta$가 전단사이므로 이것은 $y \in \theta(\operatorname{Ker} \psi)$와 같다. 따라서 $\operatorname{Ker}(\gamma \circ \psi \circ \theta^{-1}) = \theta(\operatorname{Ker} \psi) = \theta(\operatorname{Ran} \varphi) = \operatorname{Ran}(\theta \circ \varphi \circ \alpha)$이다. 짧은 완전열의 경우: 동형사상 $\alpha$, $\theta$, $\gamma$는 단사이고 전사이므로 앞 결과가 $N$에서의 완전성을 주고, $\theta \circ \varphi \circ \alpha$는 단사들의 합성이라 단사, $\gamma \circ \psi \circ \theta^{-1}$은 전사들의 합성이라 전사이다. (3)에 의해 짧은 완전열이다.

**6의 증명.** $x, y \in M$, $r \in R$이면 $j(rx + y) = (rx + y, -(rx + y)) = r(x, -x) + (y, -y)$이고([[module|가군]]의 (1)의 (ii), (iii)), $s(r(a, b) + (a', b')) = ra + a' + rb + b' = r(a + b) + (a' + b')$이므로 [[module-homomorphism|가군 준동형]]의 (2)에 의해 둘은 $R$-준동형이다. $j(x) = (0, 0)$이면 첫 성분에서 $x = 0$이므로 $j$는 단사이다. $s(a, 0) = a$이므로 $s$는 전사이다. $s(j(x)) = x + (-x) = 0$이므로 $\operatorname{Ran} j \subseteq \operatorname{Ker} s$이고, $a + b = 0$이면 $b = -a$이므로 $(a, b) = j(a)$이다. 따라서 $\operatorname{Ran} j = \operatorname{Ker} s$이고, (3)에 의해 짧은 완전열이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}$를 $\mathbb{Z}^2$에 넣고 $\mathbb{Z}$로 보내는 짧은 완전열]
$R = \mathbb{Z}$라 하자. $\varphi(a) = (2a, 3a)$인 $\varphi : \mathbb{Z} \to \mathbb{Z}^2$와 $\psi(x, y) = 3x - 2y$인 $\psi : \mathbb{Z}^2 \to \mathbb{Z}$를 보자. 둘 다 $\mathbb{Z}$-준동형이다. $\varphi(a) = (0, 0)$이면 $a = 0$이므로 $\varphi$는 단사이고, $\psi(1, 1) = 1$이므로 $\psi(n, n) = n$에서 $\psi$는 전사이다. $\psi(\varphi(a)) = 6a - 6a = 0$이다. 거꾸로 $3x = 2y$이면 $a = y - x$라 두자. $2a = 2y - 2x = 3x - 2x = x$이고 $3a = 3y - 3x = 3y - 2y = y$이므로 $(x, y) = \varphi(a)$이다. 따라서 $\operatorname{Ran} \varphi = \operatorname{Ker} \psi$이고, (3)에 의해 $0 \to \mathbb{Z} \xrightarrow{\varphi} \mathbb{Z}^2 \xrightarrow{\psi} \mathbb{Z} \to 0$은 짧은 완전열이며 $\mathbb{Z}^2/\operatorname{Ran} \varphi \cong \mathbb{Z}$이다.
:::

:::counterexample[양 끝이 같은데 가운데가 동형이 아닌 두 짧은 완전열]
$R = \mathbb{Z}$이고 $[a]_n$은 [[integers-modulo-n|법 n의 정수]]의 것이라 하자. [[module-homomorphism-examples|가군 준동형의 예]]의 (4)에 의해 $[a]_2$를 $[2a]_4$로 보내는 $\varphi : \mathbb{Z}_2 \to \mathbb{Z}_4$와 $[a]_4$를 $[a]_2$로 보내는 $\psi : \mathbb{Z}_4 \to \mathbb{Z}_2$는 $\mathbb{Z}$-준동형이다($4$는 $2 \cdot 2$를, $2$는 $4 \cdot 1$을 나눈다). $\varphi$는 $[1]_2$를 $[2]_4 \ne [0]_4$로 보내므로 단사이고, $\psi$는 전사이며, $\operatorname{Ran} \varphi = \{[0]_4, [2]_4\} = \operatorname{Ker} \psi$이다. 따라서 $0 \to \mathbb{Z}_2 \to \mathbb{Z}_4 \to \mathbb{Z}_2 \to 0$은 짧은 완전열이다. 한편 (6)에 의해 $0 \to \mathbb{Z}_2 \to \mathbb{Z}_2 \oplus \mathbb{Z}_2 \to \mathbb{Z}_2 \to 0$도 짧은 완전열이다.

그런데 $\mathbb{Z}_4$와 $\mathbb{Z}_2 \oplus \mathbb{Z}_2$는 동형이 아니다. $\mathbb{Z}_2 \oplus \mathbb{Z}_2$의 모든 원소 $x$는 $2 \cdot x = 0$을 만족하지만, $\mathbb{Z}_4$에서는 $2 \cdot [1]_4 = [2]_4 \ne [0]_4$이다. 동형사상 $\chi : \mathbb{Z}_4 \to \mathbb{Z}_2 \oplus \mathbb{Z}_2$가 있다면 $\chi(2 \cdot [1]_4) = 2 \cdot \chi([1]_4) = 0$이므로 단사성에 의해 $2 \cdot [1]_4 = [0]_4$이 되어 모순이다. 따라서 양 끝이 $\mathbb{Z}_2$, $\mathbb{Z}_2$인 짧은 완전열의 가운데 가군은 동형인 것까지도 하나로 정해지지 않는다.
:::

## 확인 질문

:::check[$0 \to M' \xrightarrow{\varphi} M \xrightarrow{\psi} M''$이 완전하고 $\psi$가 영 준동형이면 $\varphi$는 무엇인가?]
동형사상이다. $M'$에서 완전하므로 (1)의 (i)에 의해 $\varphi$는 단사이고, $M$에서 완전하므로 $\operatorname{Ran} \varphi = \operatorname{Ker} \psi = M$, 곧 $\varphi$는 전사이다.
:::

:::check[$0 \to M \to 0$이 완전하면 $M$은 무엇인가?]
영가군이다. (1)의 (iv)이다.
:::
