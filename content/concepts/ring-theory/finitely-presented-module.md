---
title: 유한 표시 가군
title_en: Finitely Presented Module
aliases: [유한 표시를 갖는 가군, 유한 제시 가군, 가군의 유한 표시와 짧은 완전열, finitely presented module, module of finite presentation, module of relations]
kind: theorem
field: ring-theory
msc: ["13C05"]
level: undergrad
summary: "유한 개의 생성원을 갖고 그 생성원 사이의 관계식도 유한 개로 생성되는 가군이 유한 표시 가군이다. 이 성질은 생성원의 선택에 관계없고, 짧은 완전열의 세 가군 사이에서 유한생성과 유한 표시가 어떻게 옮겨지는지를 증명한다."
requires: [finite-preimages-lemma, module, module-homomorphism, kernel-and-image-of-module-homomorphism, generated-submodule, quotient-module, direct-sum-of-modules, independence-and-basis-of-modules, free-module, ideal, matrix-of-homomorphism-of-free-modules, cokernel-of-a-matrix, non-noetherian-ring-example, exact-sequence-of-modules, maximal-condition-on-submodules, permanence-of-the-maximal-condition, snake-lemma, five-lemma]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Finite modules and finitely presented modules 절(Section 0517), Definition 0518, algebra.tex:349–365; Lemma 07JX, 374–388; Lemma 0519, 390–475"
    checked: original
    note: "출처의 정의는 완전열 R^m → R^n → M → 0 이 있다는 것이고 이 항목의 (1)의 (ii)이다. (2)는 Lemma 07JX, (3)의 (i)–(v)는 Lemma 0519 의 (1)–(5)이다. (3)의 (v)의 증명은 출처와 같이 뱀 보조정리로 두 여핵의 동형을 얻는다. 출처는 (iv)를 M₂ 의 표시에 M₁ 의 생성원의 들어 올림을 덧붙인 표시로 보이고, 이 항목은 핵을 바로 계산한다."
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "4장 1절, p.179–180, Example 1, Lemma 1.0; 4장 4절, Proposition 4.2, p.190; 4장 연습문제 2, p.225, 풀이 p.233"
    checked: original
    note: "출처는 유한 개의 생성원과 관계로 주어진 가군으로 정의하고, 관계식의 가군이 유한생성이라는 말과 행렬의 여핵과 동형이라는 말이 같다고 적는다. 행렬의 열이 관계, 행이 생성원이라는 약속은 이 사이트와 같다. Lemma 1.0 은 생성원을 바꾸어도 관계식의 가군이 유한생성이라는 것이고, (4)에서 N 이 자유 가군인 경우이다. 출처는 두 생성원 사이의 행렬로 새 관계의 생성원을 적고, 이 항목은 (3)의 (v)로 얻는다. Proposition 4.2 의 1, 2, 3 이 (3)의 (iv), (v), (ii)이고, 1 과 2 는 몫가군으로 적은 표시에서 바로 읽으며 3 은 가운데 가군의 제시 행렬을 양 끝의 제시 행렬로 된 블록 삼각 행렬로 적는다. 연습문제 2 는 직합인자에 관한 것으로 (5)의 한 방향이고, Example 1 은 (6)의 (i)이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이라 하자. $R$-가군과 영가군은 그 항목의 것, $R$-준동형과 동형사상은 [[module-homomorphism|가군 준동형]]의 것, $\operatorname{Ker}$와 $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것, 유한생성은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것, 기저는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것이다. $R^m$($m \ge 0$)과 직합은 [[direct-sum-of-modules|가군의 유한 직합]]의 것이고, 완전열과 짧은 완전열은 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것이다.

**유한 표시 가군.** $R$-가군 $M$이 **유한 표시**(finitely presented)인 것은 정확히 $0$ 이상인 정수 $m$과 전사 $R$-준동형 $\varepsilon : R^m \to M$으로서 $\operatorname{Ker} \varepsilon$이 유한생성인 것이 있을 때이다. $M$이 유한 표시이고 $M \cong M'$이면, $\varepsilon$에 동형사상을 합성해도 핵이 같으므로 $M'$도 유한 표시이다. 유한 표시 가군은 유한생성 가군이다.

$M$, $N$, $M_1$, $M_2$, $M_3$은 $R$-가군이다.

1. (같은 말) 다음 셋은 서로 같다.
   - (i) $M$은 유한 표시이다.
   - (ii) $0$ 이상인 정수 $m$, $n$과 완전열 $R^n \to R^m \to M \to 0$이 있다.
   - (iii) 자연수 $m$, $n$과 행렬 $A \in M_{m \times n}(R)$로서 $A$가 [[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 뜻에서 $M$의 제시인 것, 곧 $M \cong \operatorname{Coker} A$인 것이 있다.
2. (기저가 있는 가군에서의 들어 올림) $F$가 길이 $n \ge 0$인 기저를 갖는 $R$-가군이고, $\alpha : F \to M$과 $\beta : N \to M$이 $\operatorname{Ran} \alpha \subseteq \operatorname{Ran} \beta$인 $R$-준동형이면, $\beta \circ \gamma = \alpha$인 $R$-준동형 $\gamma : F \to N$이 있다.
3. (짧은 완전열) $0 \to M_1 \xrightarrow{\varphi} M_2 \xrightarrow{\psi} M_3 \to 0$이 짧은 완전열이라 하자.
   - (i) $M_1$과 $M_3$이 유한생성이면 $M_2$도 유한생성이다.
   - (ii) $M_1$과 $M_3$이 유한 표시이면 $M_2$도 유한 표시이다.
   - (iii) $M_2$가 유한생성이면 $M_3$도 유한생성이다.
   - (iv) $M_2$가 유한 표시이고 $M_1$이 유한생성이면 $M_3$은 유한 표시이다.
   - (v) $M_3$이 유한 표시이고 $M_2$가 유한생성이면 $M_1$은 유한생성이다.
4. (생성원의 선택에 관계없다) $M$이 유한 표시이고 $N$이 유한생성이며 $\beta : N \to M$이 전사 $R$-준동형이면 $\operatorname{Ker} \beta$는 유한생성이다. 특히 $M$이 유한 표시이면, $0$ 이상인 모든 정수 $k$와 모든 전사 $R$-준동형 $R^k \to M$의 핵이 유한생성이다.
5. (직합) $n$이 $0$ 이상인 정수이고 $M_1, \dots, M_n$이 $R$-가군의 열이라 하자. $\bigoplus_{i=1}^{n} M_i$가 유한 표시인 것은 정확히 모든 $M_i$가 유한 표시일 때이다.
6. (예)
   - (i) 길이가 유한한 기저를 갖는 $R$-가군은 유한 표시이다. 특히 영가군, $R$, $R^m$은 유한 표시이다.
   - (ii) $I$가 $R$의 [[ideal|아이디얼]]이면, $R$-가군 $R/I$가 유한 표시인 것은 정확히 $I$가 유한생성일 때이다.
   - (iii) $R$가 [[maximal-condition-on-submodules|극대 조건]]을 가지면, $R$-가군이 유한 표시인 것은 정확히 유한생성일 때이다.
:::

:::english
Let $R$ be a commutative ring with unity in the sense of the entry on modules. $R$-modules and zero modules are those of that entry, $R$-homomorphisms and isomorphisms are those of the entry on module homomorphisms, $\operatorname{Ker}$ and $\operatorname{Ran}$ are those of the entry on kernels and images, finite generation is that of the entry on generated submodules, and bases are those of the entry on independence and bases. $R^m$ ($m \ge 0$) and direct sums are those of the entry on finite direct sums, and exact sequences and short exact sequences are those of the entry on exact sequences.

**Finitely presented modules.** An $R$-module $M$ is **finitely presented** exactly when there are an integer $m \ge 0$ and a surjective $R$-homomorphism $\varepsilon : R^m \to M$ such that $\operatorname{Ker} \varepsilon$ is finitely generated. If $M$ is finitely presented and $M \cong M'$, then composing $\varepsilon$ with an isomorphism does not change the kernel, so $M'$ is finitely presented as well. A finitely presented module is finitely generated.

$M$, $N$, $M_1$, $M_2$, $M_3$ are $R$-modules.

1. (Equivalent forms) The following three are equivalent.
   - (i) $M$ is finitely presented.
   - (ii) There are integers $m, n \ge 0$ and an exact sequence $R^n \to R^m \to M \to 0$.
   - (iii) There are natural numbers $m$, $n$ and a matrix $A \in M_{m \times n}(R)$ that is a presentation of $M$ in the sense of the entry on cokernels of matrices, that is, $M \cong \operatorname{Coker} A$.
2. (Lifting from a module with a basis) If $F$ is an $R$-module with a basis of length $n \ge 0$, and $\alpha : F \to M$ and $\beta : N \to M$ are $R$-homomorphisms with $\operatorname{Ran} \alpha \subseteq \operatorname{Ran} \beta$, then there is an $R$-homomorphism $\gamma : F \to N$ with $\beta \circ \gamma = \alpha$.
3. (Short exact sequences) Let $0 \to M_1 \xrightarrow{\varphi} M_2 \xrightarrow{\psi} M_3 \to 0$ be a short exact sequence.
   - (i) If $M_1$ and $M_3$ are finitely generated, so is $M_2$.
   - (ii) If $M_1$ and $M_3$ are finitely presented, so is $M_2$.
   - (iii) If $M_2$ is finitely generated, so is $M_3$.
   - (iv) If $M_2$ is finitely presented and $M_1$ is finitely generated, then $M_3$ is finitely presented.
   - (v) If $M_3$ is finitely presented and $M_2$ is finitely generated, then $M_1$ is finitely generated.
4. (Independence of the choice of generators) If $M$ is finitely presented, $N$ is finitely generated and $\beta : N \to M$ is a surjective $R$-homomorphism, then $\operatorname{Ker} \beta$ is finitely generated. In particular, if $M$ is finitely presented, then for every integer $k \ge 0$ every surjective $R$-homomorphism $R^k \to M$ has a finitely generated kernel.
5. (Direct sums) Let $n$ be an integer with $n \ge 0$ and let $M_1, \dots, M_n$ be a sequence of $R$-modules. $\bigoplus_{i=1}^{n} M_i$ is finitely presented exactly when every $M_i$ is finitely presented.
6. (Examples)
   - (i) An $R$-module with a basis of finite length is finitely presented. In particular the zero module, $R$ and $R^m$ are finitely presented.
   - (ii) If $I$ is an ideal of $R$, the $R$-module $R/I$ is finitely presented exactly when $I$ is finitely generated.
   - (iii) If $R$ has the maximal condition, an $R$-module is finitely presented exactly when it is finitely generated.
:::

## 직관

가군을 적는 한 방법은 생성원과 관계식을 적는 것입니다. 생성원 $x_1, \dots, x_m$을 정하면 전사 $R^m \to M$이 생기고, 그 핵의 원소가 생성원 사이의 관계식입니다. 유한생성은 생성원을 유한 개로 적을 수 있다는 말이고, 유한 표시는 관계식까지 유한 개로 적을 수 있다는 말입니다. 그러면 가군 전체가 행렬 하나에 담깁니다. 행이 생성원, 열이 관계식입니다.

정의는 "그런 생성원이 있다"고만 말합니다. 유한 개의 생성원을 다르게 잡으면 관계식이 무한히 많이 필요해질 수도 있을 것 같지만 그렇지 않습니다. (4)가 그 말이고, 핵심은 (3)의 (v)입니다. $R^m \to M_3$을 $M_2$로 들어 올리면 두 완전열이 세로로 이어지고, 오른쪽 끝이 항등함수이므로 [[snake-lemma|뱀 보조정리]]에 의해 나머지 두 세로 준동형의 여핵이 같아집니다. $M_1$은 유한 개의 관계식이 만드는 부분과 $M_2$의 유한생성이 다스리는 여핵으로 나뉩니다.

$\mathbb{Z}$나 체 위의 다항식환처럼 극대 조건을 갖는 환 위에서는 유한생성과 유한 표시가 같은 말입니다. 유클리드 정역에서는 [[finitely-generated-module-is-finitely-presented|유한생성 가군은 행렬로 제시된다]]는 것을 이미 보았습니다. 두 말을 나누는 것은 그 밖의 환까지 한꺼번에 다루기 위해서입니다.

## 증명

:::idea
(3)의 (v)만 뱀 보조정리를 쓰고 나머지는 생성원을 모으는 일이다. $M_3$의 표시 $\varepsilon$을 $M_2$로 들어 올려 $\operatorname{Ker} \varepsilon \to M_1$을 만들고, 그 여핵이 $M_2$의 몫과 동형임을 본다.
:::

:::hint
$\psi \circ \lambda = \varepsilon$인 $\lambda : R^m \to M_2$가 있으면 $\lambda$는 $\operatorname{Ker} \varepsilon$을 어디로 보내는가?
:::

:::hint
(3)의 (iv)에서 $\psi \circ \varepsilon : R^m \to M_3$의 핵 $L$을 $\varepsilon$으로 보내면 상과 핵은 각각 무엇인가?
:::

:::proof
유한생성인 가군의 준동형에 의한 상은 유한생성이고([[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (4)), 유한생성은 동형인 가군으로 옮겨진다(같은 항목의 (6)의 (iii)). 부분가군 $N \subseteq M$과 $M/N$이 유한생성이면 $M$도 유한생성이고, $M$이 유한생성이면 $M/N$도 유한생성이다([[quotient-module|몫가군]]의 (4)). $m \ge 0$이면 $R^m$은 유한생성이므로 유한 표시 가군은 유한생성이다.

**2의 증명.** $b_1, \dots, b_n$이 $F$의 기저라 하자. 모든 $\alpha(b_k)$가 $\operatorname{Ran} \beta$에 들므로 [[finite-preimages-lemma|유한 개의 원상 보조정리]]의 (3)의 (i)에 의해 모든 $k$에서 $\beta(y_k) = \alpha(b_k)$인 $N$의 원소의 열 $y_1, \dots, y_n$이 있다. [[free-module|자유 가군과 기저의 보편 성질]]의 (2)에 의해 모든 $k$에서 $\gamma(b_k) = y_k$인 $R$-준동형 $\gamma : F \to N$이 있고, $\beta \circ \gamma$와 $\alpha$는 기저에서 값이 같으므로 그 항목의 (3)에 의해 같다.

**1의 증명.** (i)이면 (ii)이다. $\varepsilon : R^m \to M$이 전사이고 $y_1, \dots, y_n$이 $\operatorname{Ker} \varepsilon$을 생성하면, 그 일차결합 사상 $\rho : R^n \to R^m$은 상이 $\operatorname{Ker} \varepsilon$인 $R$-준동형이므로([[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (1)) $R^n \xrightarrow{\rho} R^m \xrightarrow{\varepsilon} M \to 0$은 완전하다.

(ii)이면 (iii)이다. 완전열 $R^n \xrightarrow{\rho} R^m \xrightarrow{\varepsilon} M \to 0$이 있다고 하자. $m = 0$이면 $M$은 전사 $R^0 \to M$이 있으므로 영가군이고, 행렬의 여핵과 제시의 (5)의 (iii)에 의해 $1 \times 1$ 단위행렬 $I_1$이 $M$의 제시이다. $m \ge 1$이고 $n \ge 1$이면 [[matrix-of-homomorphism-of-free-modules|자유 가군 사이 준동형의 행렬]]의 (1)의 (ii)에 의해 $\rho = T_A$인 $A \in M_{m \times n}(R)$가 있고, 뱀 보조정리의 (1)의 (i)과 (iii)에 의해 $\operatorname{Coker} A = \operatorname{Coker} \rho \cong M$이다. $m \ge 1$이고 $n = 0$이면 $\operatorname{Ran} \rho = \{0\}$이므로 $\varepsilon$은 동형사상이고, 행렬의 여핵과 제시의 (5)의 (i)에 의해 $m \times 1$ 영행렬 $O$에 대하여 $\operatorname{Coker} O \cong R^m \cong M$이다.

(iii)이면 (i)이다. $g : \operatorname{Coker} A \to M$이 동형사상이고 $\pi : R^m \to \operatorname{Coker} A$가 표준 준동형이면, $g \circ \pi$는 전사이고 그 핵은 $\operatorname{Ran} T_A$이다. 이것은 $A$의 열로 생성되므로 유한생성이다.

**3의 증명.** $\varphi$는 단사, $\psi$는 전사이고 $\operatorname{Ran} \varphi = \operatorname{Ker} \psi$이다. 가군의 완전열과 짧은 완전열의 (3)에 의해 $M_1 \cong \operatorname{Ran} \varphi$이고 $M_2/\operatorname{Ran} \varphi \cong M_3$이다.

(i) $\operatorname{Ran} \varphi$와 $M_2/\operatorname{Ran} \varphi$가 유한생성이므로 $M_2$도 유한생성이다. (iii) $M_3 = \operatorname{Ran} \psi$는 유한생성인 가군의 상이다.

(v) $\varepsilon : R^m \to M_3$이 전사이고 $K = \operatorname{Ker} \varepsilon$이 유한생성이라 하자. $\psi$가 전사이므로 (2)에 의해 $\psi \circ \lambda = \varepsilon$인 $R$-준동형 $\lambda : R^m \to M_2$가 있다. $\iota : K \to R^m$을 포함 함수라 하자. $x \in K$이면 $\psi(\lambda(x)) = \varepsilon(x) = 0$이므로 $\lambda(x) \in \operatorname{Ran} \varphi$이다. 가군 준동형의 핵과 상의 (6)의 (i)에 의해 $\varphi$는 동형사상 $M_1 \to \operatorname{Ran} \varphi$를 주므로, 그 역함수를 합성하면 $\varphi \circ \mu = \lambda \circ \iota$인 $R$-준동형 $\mu : K \to M_1$을 얻는다. 이제
$$
\begin{array}{ccccccc}
 & K & \overset{\iota}{\to} & R^m & \overset{\varepsilon}{\to} & M_3 & \to 0 \\
 & \Big\downarrow{\scriptstyle \mu} & & \Big\downarrow{\scriptstyle \lambda} & & \Big\downarrow{\scriptstyle i} & \\
0 \to & M_1 & \overset{\varphi}{\to} & M_2 & \overset{\psi}{\to} & M_3 &
\end{array}
$$
은 뱀 그림이다. 여기서 $i$는 $M_3$의 항등함수이고, $\psi \circ \lambda = i \circ \varepsilon$이다. $i$가 동형사상이므로 [[snake-lemma|뱀 보조정리]]의 (7)의 (iii)에 의해 $\operatorname{Coker} \mu \cong \operatorname{Coker} \lambda$이다. $\operatorname{Coker} \lambda$는 유한생성인 $M_2$의 몫이므로 유한생성이고, 따라서 $M_1/\operatorname{Ran} \mu$도 유한생성이다. $\operatorname{Ran} \mu$는 유한생성인 $K$의 상이므로 유한생성이다. 그러므로 $M_1$은 유한생성이다.

(iv) $\varepsilon : R^m \to M_2$가 전사이고 $K = \operatorname{Ker} \varepsilon$이 유한생성이라 하자. $\psi \circ \varepsilon : R^m \to M_3$은 전사이고, 그 핵을 $L$이라 하면 $L = \{x \in R^m : \varepsilon(x) \in \operatorname{Ran} \varphi\}$이다. $\varepsilon$이 전사이므로 $\varepsilon(L) = \operatorname{Ran} \varphi$이고, 제한 $\varepsilon|_L : L \to \operatorname{Ran} \varphi$의 핵은 $K$이다. 따라서 $0 \to K \to L \to \operatorname{Ran} \varphi \to 0$은 짧은 완전열이고, $K$와 $\operatorname{Ran} \varphi \cong M_1$이 유한생성이므로 (i)에 의해 $L$은 유한생성이다. 그러므로 $M_3$은 유한 표시이다.

(ii) $\varepsilon_1 : R^m \to M_1$과 $\varepsilon_3 : R^n \to M_3$이 전사이고 핵이 유한생성이라 하자. (2)에 의해 $\psi \circ \lambda = \varepsilon_3$인 $R$-준동형 $\lambda : R^n \to M_2$가 있다. $\varepsilon_2(a, b) = \varphi(\varepsilon_1(a)) + \lambda(b)$로 정한 $\varepsilon_2 : R^m \oplus R^n \to M_2$는 가군의 유한 직합의 (5)의 (i)에 의해 $R$-준동형이고, $\varepsilon_2 \circ \iota_1 = \varphi \circ \varepsilon_1$이며 $\psi(\varepsilon_2(a, b)) = \varepsilon_3(b)$이다. 따라서 두 짧은 완전열
$$
\begin{gathered}
0 \to R^m \xrightarrow{\iota_1} R^m \oplus R^n \xrightarrow{\operatorname{pr}_2} R^n \to 0, \\
0 \to M_1 \xrightarrow{\varphi} M_2 \xrightarrow{\psi} M_3 \to 0
\end{gathered}
$$
사이에서 $\varepsilon_1$, $\varepsilon_2$, $\varepsilon_3$은 가환 등식을 만족한다. [[five-lemma|다섯 보조정리]]의 (4)의 (ii)에 의해 $\varepsilon_2$는 전사이다. 이 그림은 뱀 그림이기도 하고 $\iota_1$이 단사이며 $\operatorname{Coker} \varepsilon_1$은 영가군이므로, 뱀 보조정리의 (4)와 (5)에 의해
$$
\begin{gathered}
0 \to \operatorname{Ker} \varepsilon_1 \to \operatorname{Ker} \varepsilon_2 \\
\to \operatorname{Ker} \varepsilon_3 \to 0
\end{gathered}
$$
은 짧은 완전열이다. (i)에 의해 $\operatorname{Ker} \varepsilon_2$는 유한생성이다. $R^m \oplus R^n \cong R^{m+n}$이므로(가군의 유한 직합의 (9)의 (ii)) $M_2$는 유한 표시이다.

**4의 증명.** $0 \to \operatorname{Ker} \beta \to N \xrightarrow{\beta} M \to 0$은 짧은 완전열이다(가군의 완전열과 짧은 완전열의 (4)의 (ii)). (3)의 (v)를 쓴다. 뒤의 문장은 $N = R^k$인 경우이다.

**5의 증명.** 먼저 $M \oplus N$을 본다. $0 \to M \xrightarrow{\iota_1} M \oplus N \xrightarrow{\operatorname{pr}_2} N \to 0$과, 두 성분의 구실을 바꾼 $0 \to N \xrightarrow{\iota_2} M \oplus N \xrightarrow{\operatorname{pr}_1} M \to 0$은 짧은 완전열이다. $M$과 $N$이 유한 표시이면 (3)의 (ii)에 의해 $M \oplus N$도 유한 표시이다. 거꾸로 $M \oplus N$이 유한 표시이면 유한생성이므로 그 상 $M$과 $N$도 유한생성이고, 두 완전열에 (3)의 (iv)를 쓰면 $N$과 $M$이 유한 표시이다.

$n$에 대한 귀납으로 증명한다. $n = 0$이면 직합은 영가군이고, $R^0$에서 가는 준동형이 전사이며 핵이 $\{0\}$이므로 유한 표시이다. $n$에서 성립한다고 하자. 가군의 유한 직합의 (9)의 (i)에 의해 $\bigoplus_{i=1}^{n+1} M_i \cong \bigl(\bigoplus_{i=1}^{n} M_i\bigr) \oplus M_{n+1}$이므로, 앞에서 본 것과 귀납 가정에 의해 이것이 유한 표시인 것은 정확히 $M_1, \dots, M_{n+1}$이 모두 유한 표시일 때이다.

**6의 증명.** (i) 길이 $m$인 기저가 있으면 그 일차결합 사상 $R^m \to M$은 동형사상이므로 전사이고 핵은 $\{0\}$이다. (ii) $0 \to I \to R \to R/I \to 0$은 짧은 완전열이고 $R$는 (i)에 의해 유한 표시이다. $I$가 유한생성이면 (3)의 (iv)에 의해, 거꾸로는 (3)의 (v)에 의해 결론을 얻는다. (iii) $M$이 유한생성이면 전사 $\varepsilon : R^m \to M$이 있고, [[permanence-of-the-maximal-condition|극대 조건의 보존]]의 (3)의 (ii)에 의해 유한생성 가군 $R^m$의 부분가군 $\operatorname{Ker} \varepsilon$은 유한생성이다. 거꾸로는 처음에 보았다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_{12}$의 두 가지 표시]
$\mathbb{Z}$-가군 $\mathbb{Z}_{12}$를 $[1]$로 생성하면 전사 $\mathbb{Z} \to \mathbb{Z}_{12}$의 핵은 $12\mathbb{Z}$이고, 행렬 $\begin{pmatrix} 12 \end{pmatrix}$가 제시입니다. $[3]$과 $[4]$로 생성할 수도 있습니다. $[4] - [3] = [1]$이기 때문입니다. 이때 전사 $\varepsilon(a, b) = [3a + 4b]$의 핵도 (4)에 의해 유한생성이어야 합니다. $12$가 $3a + 4b$를 나누면 $4$가 $3a$를, $3$이 $4b$를 나누므로 $4$는 $a$를, $3$은 $b$를 나눕니다. 거꾸로 그런 $(a, b)$는 핵에 듭니다. 따라서 핵은 $(4, 0)$과 $(0, 3)$으로 생성되고, $\begin{pmatrix} 4 & 0 \\ 0 & 3 \end{pmatrix}$도 $\mathbb{Z}_{12}$의 제시입니다.
:::

:::counterexample[유한생성이지만 유한 표시가 아닌 가군]
[[non-noetherian-ring-example|뇌터 환이 아닌 환]]의 환 $R = \{f \in \mathbb{Q}[X] : \operatorname{coef}_0(f) \in \mathbb{Z}\}$와, 상수항이 $0$인 다항식 전체로 이루어진 $R$의 아이디얼 $J$를 봅시다. 그 항목의 (2)에 의해 $J$는 유한생성이 아닙니다. $R$-가군 $R/J$는 원소 $1 + J$ 하나로 생성되지만, (6)의 (ii)에 의해 유한 표시가 아닙니다. 생성원 하나를 두고도 관계식이 유한 개로 생성되지 않는 것입니다.
:::

## 확인 질문

:::check[(3)의 (v)에서 $M_3$이 유한생성이기만 하면 결론이 성립하는가?]
성립하지 않을 수 있습니다. 반례 '유한생성이지만 유한 표시가 아닌 가군'의 $0 \to J \to R \to R/J \to 0$에서 $R$와 $R/J$는 유한생성이지만 $J$는 유한생성이 아닙니다.
:::

:::check[$M_2$가 유한 표시이면 $M_1$이나 $M_3$은 유한 표시인가?]
둘 다 아닐 수 있습니다. 같은 짧은 완전열 $0 \to J \to R \to R/J \to 0$에서 $R$는 유한 표시이지만, $J$는 유한생성도 아니고 $R/J$는 유한 표시가 아닙니다. $M_1$이 유한생성이라는 것을 더하면 (3)의 (iv)에 의해 $M_3$은 유한 표시가 됩니다.
:::
