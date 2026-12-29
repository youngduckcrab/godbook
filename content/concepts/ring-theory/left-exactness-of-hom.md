---
title: 준동형 가군의 왼쪽 완전성
title_en: Left Exactness of Hom
aliases: [Hom 의 왼쪽 완전성, 준동형 가군과 완전열, left exactness of Hom, Hom and exact sequences]
kind: theorem
field: ring-theory
msc: ["13C05", "18G35"]
level: undergrad
summary: "완전열에 준동형의 가군을 씌우면 왼쪽에 0 을 둔 완전열이 되고, 이 성질이 거꾸로 처음 열의 완전성을 정한다. 갈라지는 짧은 완전열과, 길이가 유한한 기저가 있는 가군에서 나가는 준동형에서는 오른쪽 끝까지 완전하다. 일반적으로는 오른쪽 끝의 전사가 깨지는 예가 있다."
requires: [module, module-homomorphism, kernel-and-image-of-module-homomorphism, generated-submodule, quotient-module, first-isomorphism-theorem-for-modules, direct-sum-of-modules, independence-and-basis-of-modules, free-module, cokernel-of-a-matrix, exact-sequence-of-modules, maximal-condition-on-submodules, permanence-of-the-maximal-condition, snake-lemma, split-exact-sequence, finitely-presented-module, module-of-homomorphisms]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Internal Hom 절(Section 0581), Lemma 0582, algebra.tex:1495–1511"
    checked: original
    note: "출처의 (1)은 이 항목의 (1)과 (3)을, (2)는 (2)와 (4)를 합친 것이고, 출처는 증명을 생략한다. 출처의 거꾸로 방향은 모든 가군 N 에서의 완전성을 가정하는데, (3)은 그 가운데 세 가군만, (4)는 R 하나만 쓴다."
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "2장 6절, Fact 6.1, Fact 6.2, p.61; 4장 4절, Proposition 4.12, p.198"
    checked: original
    note: "Fact 6.1 이 (2), Fact 6.2 가 (1)이다. 증명의 줄거리도 같다. (2)에서는 단사의 상 위의 역함수를 합성하고, (1)에서는 핵을 포함하는 준동형을 몫으로 내린다. Proposition 4.12 는 연접환 위의 유한 표시 가군 둘에서 준동형의 가군이 유한 표시라는 것이고, (7)은 극대 조건을 갖는 환에서 유한생성만 말한다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "Theorem 8.1.2, p. 160; Example 8.1.2, p. 161"
    checked: original
    note: "출처는 아벨군에서 진술한다. Theorem 8.1.2 의 앞부분이 (1)이고, 갈라지는 짧은 완전열이면 쌍대의 열도 갈라진다는 뒷부분이 (5)의 첫째 열이다. Example 8.1.2 는 ℤ 에서 2 를 곱하는 사상으로 오른쪽 끝의 전사가 깨지는 것을 보이며, (8)의 (i)과 같은 예이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이라 하자. $R$-준동형은 [[module-homomorphism|가군 준동형]]의 것이고, $\operatorname{ModHom}_R(M, N)$과 $\varphi^*$, $\psi_*$는 [[module-of-homomorphisms|준동형의 가군]]의 것, 완전열과 짧은 완전열은 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것이다. 여핵 $\operatorname{Coker}$는 [[snake-lemma|뱀 보조정리]]의 것, 갈라진다는 말과 단면은 [[split-exact-sequence|갈라지는 짧은 완전열]]의 것이다. 이 항목에서 $\operatorname{ModHom}_R$을 줄여 $\operatorname{ModHom}$으로 쓴다. $L$, $M$, $N$과 프라임을 붙인 것은 모두 $R$-가군이다.

1. (첫째 변수) $M' \xrightarrow{\varphi} M \xrightarrow{\psi} M'' \to 0$이 완전하면, 모든 $R$-가군 $N$에서
   $$
   \begin{aligned}
   0 &\to \operatorname{ModHom}(M'', N) \\
   &\xrightarrow{\psi^*} \operatorname{ModHom}(M, N) \\
   &\xrightarrow{\varphi^*} \operatorname{ModHom}(M', N)
   \end{aligned}
   $$
   은 완전하다.
2. (둘째 변수) $0 \to N' \xrightarrow{\varphi} N \xrightarrow{\psi} N''$이 완전하면, 모든 $R$-가군 $M$에서
   $$
   \begin{aligned}
   0 &\to \operatorname{ModHom}(M, N') \\
   &\xrightarrow{\varphi_*} \operatorname{ModHom}(M, N) \\
   &\xrightarrow{\psi_*} \operatorname{ModHom}(M, N'')
   \end{aligned}
   $$
   은 완전하다.
3. ((1)의 거꾸로) $\varphi : M' \to M$과 $\psi : M \to M''$이 $R$-준동형이라 하자. $N$이 $\operatorname{Coker} \psi$, $M''$, $\operatorname{Coker} \varphi$인 세 경우에 (1)의 열이 완전하면 $M' \xrightarrow{\varphi} M \xrightarrow{\psi} M'' \to 0$은 완전하다. 특히 모든 $R$-가군 $N$에서 (1)의 열이 완전하면 그렇다.
4. ((2)의 거꾸로) $\varphi : N' \to N$과 $\psi : N \to N''$이 $R$-준동형이라 하자. $M = R$일 때 (2)의 열이 완전하면 $0 \to N' \xrightarrow{\varphi} N \xrightarrow{\psi} N''$은 완전하다.
5. (갈라지는 경우) $0 \to L' \xrightarrow{\varphi} L \xrightarrow{\psi} L'' \to 0$이 갈라지는 짧은 완전열이면, 모든 $R$-가군 $M$, $N$에서 다음 둘도 갈라지는 짧은 완전열이다.
   $$
   \begin{aligned}
   0 &\to \operatorname{ModHom}(L'', N) \\
   &\xrightarrow{\psi^*} \operatorname{ModHom}(L, N) \\
   &\xrightarrow{\varphi^*} \operatorname{ModHom}(L', N) \to 0, \\
   0 &\to \operatorname{ModHom}(M, L') \\
   &\xrightarrow{\varphi_*} \operatorname{ModHom}(M, L) \\
   &\xrightarrow{\psi_*} \operatorname{ModHom}(M, L'') \to 0
   \end{aligned}
   $$
6. (기저가 있는 가군에서 나가는 준동형) $M$에 길이가 유한한 [[independence-and-basis-of-modules|기저]]가 있다고 하자.
   - (i) $\psi : N \to N''$이 전사 $R$-준동형이면 $\psi_* : \operatorname{ModHom}(M, N) \to \operatorname{ModHom}(M, N'')$도 전사이다.
   - (ii) $N' \xrightarrow{\varphi} N \xrightarrow{\psi} N''$이 $N$에서 완전하면
     $$
     \begin{aligned}
     &\operatorname{ModHom}(M, N') \\
     &\quad \xrightarrow{\varphi_*} \operatorname{ModHom}(M, N) \\
     &\quad \xrightarrow{\psi_*} \operatorname{ModHom}(M, N'')
     \end{aligned}
     $$
     도 가운데에서 완전하다.
7. (유한생성) $m$이 $0$ 이상인 정수이고 $x_1, \dots, x_m$이 $M$을 [[generated-submodule|생성]]하면, $\alpha$를 $j$번째 성분이 $\alpha(x_j)$인 원소로 보내는 함수 $\operatorname{ModHom}(M, N) \to \bigoplus_{j=1}^{m} N$은 단사인 $R$-준동형이다. 따라서 $R$가 [[maximal-condition-on-submodules|극대 조건]]을 갖고 $M$과 $N$이 유한생성이면 $\operatorname{ModHom}(M, N)$도 유한생성이다.
8. (오른쪽 끝의 전사가 깨지는 예) $R = \mathbb{Z}$이고 $0 \to \mathbb{Z} \xrightarrow{\varphi} \mathbb{Z} \xrightarrow{\psi} \mathbb{Z}_2 \to 0$이 $\varphi(x) = 2x$, $\psi(x) = [x]$로 정한 짧은 완전열이라 하자.
   - (i) $\varphi^* : \operatorname{ModHom}(\mathbb{Z}, \mathbb{Z}) \to \operatorname{ModHom}(\mathbb{Z}, \mathbb{Z})$는 전사가 아니다.
   - (ii) $\psi_* : \operatorname{ModHom}(\mathbb{Z}_2, \mathbb{Z}) \to \operatorname{ModHom}(\mathbb{Z}_2, \mathbb{Z}_2)$는 전사가 아니다.
:::

:::english
Let $R$ be a commutative ring with unity in the sense of the entry on modules. $R$-homomorphisms are those of the entry on module homomorphisms, $\operatorname{ModHom}_R(M, N)$, $\varphi^*$ and $\psi_*$ are those of the entry on modules of homomorphisms, and exact sequences and short exact sequences are those of the entry on exact sequences. Cokernels $\operatorname{Coker}$ are those of the entry on the snake lemma, and splitting and sections are those of the entry on split short exact sequences. In this entry $\operatorname{ModHom}_R$ is abbreviated to $\operatorname{ModHom}$. $L$, $M$, $N$ and the same letters with primes are all $R$-modules.

1. (First variable) If $M' \xrightarrow{\varphi} M \xrightarrow{\psi} M'' \to 0$ is exact, then for every $R$-module $N$
   $$
   \begin{aligned}
   0 &\to \operatorname{ModHom}(M'', N) \\
   &\xrightarrow{\psi^*} \operatorname{ModHom}(M, N) \\
   &\xrightarrow{\varphi^*} \operatorname{ModHom}(M', N)
   \end{aligned}
   $$
   is exact.
2. (Second variable) If $0 \to N' \xrightarrow{\varphi} N \xrightarrow{\psi} N''$ is exact, then for every $R$-module $M$
   $$
   \begin{aligned}
   0 &\to \operatorname{ModHom}(M, N') \\
   &\xrightarrow{\varphi_*} \operatorname{ModHom}(M, N) \\
   &\xrightarrow{\psi_*} \operatorname{ModHom}(M, N'')
   \end{aligned}
   $$
   is exact.
3. (Converse of (1)) Let $\varphi : M' \to M$ and $\psi : M \to M''$ be $R$-homomorphisms. If the sequence of (1) is exact in the three cases where $N$ is $\operatorname{Coker} \psi$, $M''$, $\operatorname{Coker} \varphi$, then $M' \xrightarrow{\varphi} M \xrightarrow{\psi} M'' \to 0$ is exact. In particular this holds if the sequence of (1) is exact for every $R$-module $N$.
4. (Converse of (2)) Let $\varphi : N' \to N$ and $\psi : N \to N''$ be $R$-homomorphisms. If the sequence of (2) is exact for $M = R$, then $0 \to N' \xrightarrow{\varphi} N \xrightarrow{\psi} N''$ is exact.
5. (The split case) If $0 \to L' \xrightarrow{\varphi} L \xrightarrow{\psi} L'' \to 0$ is a split short exact sequence, then for all $R$-modules $M$, $N$ the following two are also split short exact sequences.
   $$
   \begin{aligned}
   0 &\to \operatorname{ModHom}(L'', N) \\
   &\xrightarrow{\psi^*} \operatorname{ModHom}(L, N) \\
   &\xrightarrow{\varphi^*} \operatorname{ModHom}(L', N) \to 0, \\
   0 &\to \operatorname{ModHom}(M, L') \\
   &\xrightarrow{\varphi_*} \operatorname{ModHom}(M, L) \\
   &\xrightarrow{\psi_*} \operatorname{ModHom}(M, L'') \to 0
   \end{aligned}
   $$
6. (Homomorphisms from a module with a basis) Suppose that $M$ has a basis of finite length.
   - (i) If $\psi : N \to N''$ is a surjective $R$-homomorphism, then $\psi_* : \operatorname{ModHom}(M, N) \to \operatorname{ModHom}(M, N'')$ is surjective as well.
   - (ii) If $N' \xrightarrow{\varphi} N \xrightarrow{\psi} N''$ is exact at $N$, then
     $$
     \begin{aligned}
     &\operatorname{ModHom}(M, N') \\
     &\quad \xrightarrow{\varphi_*} \operatorname{ModHom}(M, N) \\
     &\quad \xrightarrow{\psi_*} \operatorname{ModHom}(M, N'')
     \end{aligned}
     $$
     is exact in the middle as well.
7. (Finite generation) If $m$ is an integer with $m \ge 0$ and $x_1, \dots, x_m$ generate $M$, the function $\operatorname{ModHom}(M, N) \to \bigoplus_{j=1}^{m} N$ sending $\alpha$ to the element whose $j$-th component is $\alpha(x_j)$ is an injective $R$-homomorphism. Hence if $R$ has the maximal condition and $M$ and $N$ are finitely generated, $\operatorname{ModHom}(M, N)$ is finitely generated as well.
8. (Examples where surjectivity at the right end fails) Let $R = \mathbb{Z}$ and let $0 \to \mathbb{Z} \xrightarrow{\varphi} \mathbb{Z} \xrightarrow{\psi} \mathbb{Z}_2 \to 0$ be the short exact sequence with $\varphi(x) = 2x$, $\psi(x) = [x]$.
   - (i) $\varphi^* : \operatorname{ModHom}(\mathbb{Z}, \mathbb{Z}) \to \operatorname{ModHom}(\mathbb{Z}, \mathbb{Z})$ is not surjective.
   - (ii) $\psi_* : \operatorname{ModHom}(\mathbb{Z}_2, \mathbb{Z}) \to \operatorname{ModHom}(\mathbb{Z}_2, \mathbb{Z}_2)$ is not surjective.
:::

## 직관

(1)은 생성원과 관계식의 말로 읽을 수 있습니다. $M' \to M \to M'' \to 0$이 완전하면 $M''$은 $M$에서 $M'$의 상을 $0$으로 만든 것입니다. 그러니 $M''$에서 나가는 준동형은 $M$에서 나가는 준동형 가운데 $M'$에서 온 원소를 모두 $0$으로 보내는 것과 같습니다. $M$이 $R^m$이고 $M'$이 $R^n$이면 생성원의 값 $m$개가 관계식 $n$개를 만족하는지를 보는 계산입니다.

(2)는 부분가군의 말입니다. $N'$이 $\psi$의 핵이면, $N'$으로 가는 준동형은 $N$으로 가는 준동형 가운데 $\psi$와 합성해 $0$이 되는 것입니다.

두 경우 모두 왼쪽 끝은 저절로 완전하지만 오른쪽 끝의 전사는 남는 문제입니다. $\varphi$가 단사일 때 (1)에서 그것은 부분가군 $M'$ 위의 준동형을 $M$ 전체로 넓힐 수 있는가이고, $\psi$가 전사일 때 (2)에서는 $N''$으로 가는 준동형을 $N$으로 들어 올릴 수 있는가입니다. 넓히기도 들어 올리기도 늘 되지는 않습니다. $\mathbb{Z}$의 부분가군 $2\mathbb{Z}$ 위에서 $2$를 $1$로 보내는 준동형은 $\mathbb{Z}$로 가는 준동형으로 넓어지지 않습니다. $1$의 값이 $\frac{1}{2}$이어야 하기 때문입니다.

## 증명

:::idea
(1)은 핵을 포함하는 준동형이 몫을 거친다는 것이고, (2)는 핵 안에 값을 갖는 준동형이 핵으로 가는 준동형이라는 것이다. 거꾸로는 표준 준동형과 항등함수를 넣어 본다.
:::

:::hint
(3)에서 $\psi$가 전사임을 보이려면 $N = \operatorname{Coker} \psi$로 두고 표준 준동형 $M'' \to \operatorname{Coker} \psi$를 $\psi^*$로 보내 보라.
:::

:::hint
(6)의 (ii)에서 $\psi \circ \beta$가 영 준동형이면 $\operatorname{Ran} \beta$와 $\operatorname{Ran} \varphi$는 어떤 관계인가?
:::

:::proof
[[module-of-homomorphisms|준동형의 가군]]의 (2)에 의해 $\varphi^*$, $\psi^*$, $\varphi_*$, $\psi_*$는 $R$-준동형이고, $\varphi^* \circ \psi^* = (\psi \circ \varphi)^*$, $\psi_* \circ \varphi_* = (\psi \circ \varphi)_*$이다. 영 준동형을 합성하면 영 준동형이다.

**1의 증명.** $\alpha \in \operatorname{ModHom}(M'', N)$이고 $\alpha \circ \psi$가 영 준동형이면, $\psi$가 전사이므로 $\alpha$의 모든 값이 $0$이다. 따라서 $\psi^*$는 단사이다. $\psi \circ \varphi$가 영 준동형이므로 $\operatorname{Ran} \psi^* \subseteq \operatorname{Ker} \varphi^*$이다. 거꾸로 $\beta \in \operatorname{ModHom}(M, N)$이고 $\beta \circ \varphi$가 영 준동형이라 하자. $K = \operatorname{Ker} \psi = \operatorname{Ran} \varphi$로 두면 $K \subseteq \operatorname{Ker} \beta$이므로, [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (1)의 (i)에 의해 $\bar{\beta}(x + K) = \beta(x)$인 $R$-준동형 $\bar{\beta} : M/K \to N$이 있고, 같은 항목의 (3)에 의해 $\bar{\psi}(x + K) = \psi(x)$인 동형사상 $\bar{\psi} : M/K \to M''$이 있다. $\alpha = \bar{\beta} \circ \bar{\psi}^{-1}$로 두면 모든 $x \in M$에서 $\alpha(\psi(x)) = \bar{\beta}(x + K) = \beta(x)$이므로 $\beta = \psi^*(\alpha)$이다.

**2의 증명.** $\varphi$가 단사이므로 $\varphi \circ \alpha$가 영 준동형이면 $\alpha$도 그렇다. 따라서 $\varphi_*$는 단사이다. $\psi \circ \varphi$가 영 준동형이므로 $\operatorname{Ran} \varphi_* \subseteq \operatorname{Ker} \psi_*$이다. 거꾸로 $\beta \in \operatorname{ModHom}(M, N)$이고 $\psi \circ \beta$가 영 준동형이면 $\operatorname{Ran} \beta \subseteq \operatorname{Ker} \psi = \operatorname{Ran} \varphi$이다. [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (6)의 (i)에 의해 $\varphi$는 동형사상 $N' \to \operatorname{Ran} \varphi$를 준다. $\beta$를 $M \to \operatorname{Ran} \varphi$로 본 것에 그 역함수를 합성한 것을 $\alpha$라 하면 $\varphi \circ \alpha = \beta$이다.

**3의 증명.** *$\psi$가 전사이다.* $N = \operatorname{Coker} \psi$로 두고 $\pi : M'' \to \operatorname{Coker} \psi$를 표준 준동형이라 하자. $\operatorname{Ker} \pi = \operatorname{Ran} \psi$이므로([[quotient-module|몫가군]]의 (3)) $\psi^*(\pi) = \pi \circ \psi$는 영 준동형이다. $\psi^*$가 단사이므로 $\pi$는 영 준동형이고, $\operatorname{Ran} \psi = \operatorname{Ker} \pi = M''$이다.

*$\operatorname{Ran} \varphi \subseteq \operatorname{Ker} \psi$이다.* $N = M''$으로 두면 $\psi = \psi^*(i_{M''})$이 $\operatorname{Ker} \varphi^*$에 들므로 $\psi \circ \varphi$는 영 준동형이다.

*$\operatorname{Ker} \psi \subseteq \operatorname{Ran} \varphi$이다.* $N = \operatorname{Coker} \varphi$로 두고 $\rho : M \to \operatorname{Coker} \varphi$를 표준 준동형이라 하자. $\rho \circ \varphi$는 영 준동형이므로 $\rho \in \operatorname{Ker} \varphi^* = \operatorname{Ran} \psi^*$이고, $\rho = \chi \circ \psi$인 $\chi : M'' \to \operatorname{Coker} \varphi$가 있다. $\psi(x) = 0$이면 $\rho(x) = \chi(0) = 0$이므로 $x \in \operatorname{Ker} \rho = \operatorname{Ran} \varphi$이다.

**4의 증명.** $y$가 $R$-가군의 원소이면 $r$을 $ry$로 보내는 $R$에서의 준동형을 $\alpha_y$로 쓰자. $\alpha_y(1) = y$이고, 준동형 $\chi$에 대하여 $\chi \circ \alpha_y = \alpha_{\chi(y)}$이다. $y \in N'$이고 $\varphi(y) = 0$이면 $\varphi_*(\alpha_y)$는 영 준동형이므로 $\alpha_y$도 그렇고 $y = 0$이다. 따라서 $\varphi$는 단사이다. $y \in N'$이면 $\psi(\varphi(y)) = \bigl(\psi_*(\varphi_*(\alpha_y))\bigr)(1) = 0$이다. $y \in N$이고 $\psi(y) = 0$이면 $\psi_*(\alpha_y) = \alpha_0$은 영 준동형이므로 $\alpha_y = \varphi \circ \alpha$인 $\alpha : R \to N'$이 있고, $y = \varphi(\alpha(1)) \in \operatorname{Ran} \varphi$이다.

**5의 증명.** [[split-exact-sequence|갈라지는 짧은 완전열]]의 정의와 그 항목의 (1)의 (ii)에 의해 $\psi \circ s = i_{L''}$인 $s : L'' \to L$과 $r \circ \varphi = i_{L'}$인 $r : L \to L'$이 있다. 준동형의 가군의 (2)의 (ii)에 의해 $\varphi^* \circ r^* = (r \circ \varphi)^*$와 $\psi_* \circ s_* = (\psi \circ s)_*$는 항등함수이다. 따라서 $\varphi^*$와 $\psi_*$는 전사이고, (1)과 (2)에 의해 두 열은 짧은 완전열이다. $r^*$와 $s_*$가 각각의 단면이다.

**6의 증명.** (i) $\beta \in \operatorname{ModHom}(M, N'')$이면 $\operatorname{Ran} \beta \subseteq N'' = \operatorname{Ran} \psi$이므로 [[finitely-presented-module|유한 표시 가군]]의 (2)에 의해 $\psi \circ \gamma = \beta$인 $\gamma : M \to N$이 있다. (ii) $\psi \circ \varphi$가 영 준동형이므로 $\operatorname{Ran} \varphi_* \subseteq \operatorname{Ker} \psi_*$이다. $\psi \circ \beta$가 영 준동형이면 $\operatorname{Ran} \beta \subseteq \operatorname{Ker} \psi = \operatorname{Ran} \varphi$이므로 같은 (2)에 의해 $\varphi \circ \gamma = \beta$인 $\gamma : M \to N'$이 있다.

**7의 증명.** 각 성분은 준동형의 가군의 (2)의 (iv)에 의해 $R$-준동형이므로 [[direct-sum-of-modules|가군의 유한 직합]]의 (5)의 (ii)에 의해 이 함수는 $R$-준동형이다. 모든 $j$에서 $\alpha(x_j) = 0$이면 $\alpha$는 영 준동형과 생성원에서 값이 같으므로 [[free-module|자유 가군과 기저의 보편 성질]]의 (3)에 의해 영 준동형이다. 따라서 단사이다.

$R$가 극대 조건을 갖고 $N$이 유한생성이면 [[permanence-of-the-maximal-condition|극대 조건의 보존]]의 (3)에 의해 $N$과 $\bigoplus_{j=1}^{m} N$이 극대 조건을 가지므로, 그 부분가군은 유한생성이다([[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 (1)). $\operatorname{ModHom}(M, N)$은 이 함수의 상과 동형이므로 유한생성이다.

**8의 증명.** 이것이 짧은 완전열이라는 것은 갈라지는 짧은 완전열의 (5)의 (i)이다. (i) $\beta \in \operatorname{ModHom}(\mathbb{Z}, \mathbb{Z})$이면 $\varphi^*(\beta)(1) = \beta(2) = 2\beta(1)$은 짝수이므로, $1$에서의 값이 $1$인 항등함수는 $\varphi^*$의 상에 들지 않는다. (ii) 준동형의 가군의 (5)의 (iii)에 의해 $\operatorname{ModHom}(\mathbb{Z}_2, \mathbb{Z})$는 영가군이지만, $\operatorname{ModHom}(\mathbb{Z}_2, \mathbb{Z}_2)$에는 영 준동형이 아닌 항등함수가 있다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_{12}$에서 나가는 준동형을 표시로 계산하기]
$\mathbb{Z} \xrightarrow{\varphi} \mathbb{Z} \xrightarrow{\psi} \mathbb{Z}_{12} \to 0$에서 $\varphi(x) = 12x$, $\psi(x) = [x]$라 합시다. $\mathbb{Z}$에서 나가는 준동형 $\alpha$를 $\alpha(1)$로 읽으면 $\operatorname{ModHom}(\mathbb{Z}, N)$은 $N$이고 $\varphi^*$는 $12$를 곱하는 사상입니다. 따라서 (1)에 의해 $\operatorname{ModHom}(\mathbb{Z}_{12}, N)$은 $12y = 0$인 $y \in N$ 전체와 동형입니다. $N = \mathbb{Z}_8$이면 $12y = 4y$이므로 $[0]$, $[2]$, $[4]$, $[6]$의 네 원소입니다.
:::

:::example[행렬이 제시하는 가군에서 나가는 준동형]
$A \in M_{m \times n}(R)$이고 $\pi : R^m \to \operatorname{Coker} A$가 표준 준동형이면 $R^n \xrightarrow{T_A} R^m \xrightarrow{\pi} \operatorname{Coker} A \to 0$은 뱀 보조정리의 (1)에 의해 완전합니다. (1)에 의해 [[cokernel-of-a-matrix|행렬의 여핵]] $\operatorname{Coker} A$에서 $N$으로 가는 준동형은, $R^m$에서 $N$으로 가는 준동형 $\beta$ 가운데 $\beta \circ T_A$가 영 준동형인 것과 하나씩 짝지어집니다. $y_j = \beta(e_j)$로 쓰면 조건은 모든 $k$에서 $\sum_{j=1}^{m} a_{j,k}\,y_j = 0$입니다. 생성원의 값 $y_1, \dots, y_m$이 $A$의 열이 적은 관계식을 모두 지킨다는 뜻입니다.
:::

:::counterexample[$\psi$가 전사가 아닌 완전열]
$0 \to \mathbb{Z} \xrightarrow{\psi} \mathbb{Z}$에서 $\psi(x) = 2x$라 합시다. $\psi$가 단사이므로 이 열은 완전하지만 $\psi$는 전사가 아닙니다. $N = \mathbb{Z}_2$이면 $\alpha \in \operatorname{ModHom}(\mathbb{Z}, \mathbb{Z}_2)$에서 $\psi^*(\alpha)(1) = \alpha(2) = 2\alpha(1) = [0]$이므로 $\psi^*$는 영 준동형입니다. $\operatorname{ModHom}(\mathbb{Z}, \mathbb{Z}_2)$에는 $x$를 $[x]$로 보내는 준동형이 있으므로 $\psi^*$는 단사가 아닙니다. (1)에서 열의 오른쪽 끝에 $0$이 있다는 가정이 빠진 경우입니다.
:::

## 확인 질문

:::check[(8)의 짧은 완전열에서 $\varphi^*$가 전사가 되는 $N$도 있는가?]
있습니다. $N = \mathbb{Q}$이면 $\beta \in \operatorname{ModHom}(\mathbb{Z}, \mathbb{Q})$에 대하여 $\gamma(x) = \frac{1}{2}\beta(x)$가 $\varphi^*(\gamma)(x) = \gamma(2x) = \beta(x)$를 만족합니다. $N = \mathbb{Z}_3$도 그렇습니다. $\gamma(x) = 2\beta(x)$로 두면 $\gamma(2x) = 4\beta(x) = \beta(x)$입니다.
:::

:::check[(8)의 (ii)는 (6)과 어긋나지 않는가?]
어긋나지 않습니다. (6)은 $M$에 길이가 유한한 기저가 있다고 가정하는데 $\mathbb{Z}$-가군 $\mathbb{Z}_2$에는 그런 기저가 없습니다. 오히려 (6)의 (i)과 (8)의 (ii)를 합치면 $\mathbb{Z}_2$에 그런 기저가 없다는 것이 다시 나옵니다.
:::
