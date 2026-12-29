---
title: 유한생성 사영 가군
title_en: Finitely Generated Projective Module
aliases: [사영 가군, 사영가군, 유한생성 사영가군, 올림 성질, projective module, finitely generated projective module, lifting property, direct summand of a free module]
kind: definition
field: ring-theory
msc: ["13C10", "16D40"]
level: undergrad
summary: "전사 준동형을 거슬러 준동형을 올릴 수 있는 유한생성 가군을 사영 가군이라 한다. 길이가 유한한 기저가 있는 가군의 직합인자라는 것과 같은 말이다. 유한 직합과 직합인자로 옮겨지고 유한 표시이며, 사영 가군으로 끝나는 짧은 완전열은 갈라진다. 자유 가군이 아닌 사영 가군과 사영 가군이 아닌 유한생성 가군의 예를 든다."
requires: [integers-modulo-n, ring-examples, finitely-generated-module-is-quotient-of-free, module, module-homomorphism, module-homomorphism-examples, kernel-and-image-of-module-homomorphism, generated-submodule, cyclic-module-and-annihilator, direct-sum-of-modules, internal-direct-sum-of-submodules, free-module, exact-sequence-of-modules, split-exact-sequence, finitely-presented-module, module-of-homomorphisms, left-exactness-of-hom]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Projective modules 절(Section 05CD), Definition 05CE, algebra.tex:18792–18797; Lemma 05CF, 18806–18855; Lemma 065Q, 18875–18884; Finite projective modules 절(Section 00NV), Lemma 00NX, 19038–19179"
    checked: original
    note: "출처는 유한생성이 아닌 가군까지 다루고, ModHom(P, −) 이 완전열을 보존하는 것으로 사영 가군을 정의한 뒤 전사에서 확인하면 된다고 적는다. 이 항목은 유한생성 가군에서 올림으로 정의하고 출처의 정의를 (6)으로 증명한다. Lemma 05CF 는 사영 가군이 자유 가군의 직합인자라는 것과 Ext 로 적은 조건이 서로 같다는 것이고, (1)의 (iii)은 그 앞부분을 길이가 유한한 기저로 적은 것이다. Lemma 065Q 는 사영 가군의 직합이 사영 가군이라는 것이다. Lemma 00NX 의 (2)와 (3)이 (1)의 (i)과 (iii)이고, 유한 표시라는 것은 그 보조정리의 (1)에 들어 있다."
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "4장 1절, Example 2, p.179; 5장 2절, Theorem 2.1, p.247–248; Definition 2.5, p.250; Fact 2.6, p.250–251"
    checked: original
    note: "출처는 A^n 과 동형인 직합의 인자라는 것으로 유한생성 사영 가군을 정하고, Theorem 2.1 에서 (1)의 (i), (ii), (iv)에 해당하는 조건 (c4), (c3), (c1)이 그것과 같음을 보인다. 증명은 (b1)의 좌표계를 거쳐 올림을 만든다. 이 항목은 기저가 있는 가군에서의 들어 올림을 바로 쓴다. Definition 2.5 는 유한생성을 가정하지 않은 사영 가군을 이 항목과 같은 올림의 조건으로 정의한다. Fact 2.6 의 3 이 (5)의 (ii)의 앞부분이다. 4장의 Example 2 는 유한생성 사영 가군이 유한 표시라는 것으로 (5)의 (i)이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이라 하자. $R$-가군과 영가군은 그 항목의 것, $R$-준동형, 동형사상, 항등함수 $i_M$은 [[module-homomorphism|가군 준동형]]의 것, 유한생성은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이다. $R^n$($n \ge 0$)과 직합, 포함 $\iota_k$, 사영 $\operatorname{pr}_k$는 [[direct-sum-of-modules|가군의 유한 직합]]의 것, 내부 직합은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 것, 자유 가군(길이가 유한한 기저가 있는 가군)은 [[free-module|자유 가군과 기저의 보편 성질]]의 것이다. 완전열과 짧은 완전열은 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것, 갈라진다는 말은 [[split-exact-sequence|갈라지는 짧은 완전열]]의 것, 유한 표시는 [[finitely-presented-module|유한 표시 가군]]의 것, $\operatorname{ModHom}_R$과 $\psi_*$는 [[module-of-homomorphisms|준동형의 가군]]의 것이다.

**올림.** $\pi : M \to N$과 $\varphi : P \to N$이 $R$-준동형일 때, $\pi \circ \psi = \varphi$인 $R$-준동형 $\psi : P \to M$을 $\pi$에 대한 $\varphi$의 **올림**(lift)이라 한다.

**사영 가군.** 유한생성 $R$-가군 $P$가 **사영 가군**(projective module)인 것은 정확히 모든 $R$-가군 $M$, $N$과 모든 전사 $R$-준동형 $\pi : M \to N$, 모든 $R$-준동형 $\varphi : P \to N$에 대하여 $\pi$에 대한 $\varphi$의 올림이 있을 때이다. 여기서 $M$과 $N$은 유한생성이 아니어도 된다. 이 강의는 사영 가군이라는 말을 유한생성 가군에만 쓴다. 따라서 "사영 가군"은 늘 유한생성 사영 가군을 뜻한다.

1. (같은 말) $P$가 유한생성 $R$-가군이면 다음 넷은 서로 같다.
   - (i) $P$는 사영 가군이다.
   - (ii) 모든 $R$-가군 $M$과 모든 전사 $R$-준동형 $\rho : M \to P$에 대하여 $\rho \circ s = i_P$인 $R$-준동형 $s : P \to M$이 있다.
   - (iii) $P \oplus Q \cong R^n$인 $R$-가군 $Q$와 $0$ 이상인 정수 $n$이 있다.
   - (iv) $0$ 이상인 정수 $n$과 $R$-준동형 $\rho : R^n \to P$, $s : P \to R^n$으로서 $\rho \circ s = i_P$인 것이 있다.

   유한생성이라고 가정하지 않은 $R$-가군 $P$가 (iii)이나 (iv)를 만족하면 $P$는 유한생성이고, 따라서 사영 가군이다.
2. (동형) $P$가 사영 가군이고 $P \cong P'$이면 $P'$도 사영 가군이다.
3. (자유 가군) 자유 가군은 사영 가군이다. 특히 영가군과 $R$, 모든 $n \ge 0$에서 $R^n$은 사영 가군이다.
4. (직합)
   - (i) $n$이 $0$ 이상인 정수이고 $P_1, \dots, P_n$이 $R$-가군의 열이면, $\bigoplus_{i=1}^{n} P_i$가 사영 가군인 것은 정확히 모든 $P_i$가 사영 가군일 때이다.
   - (ii) $R$-가군 $P$가 두 부분가군 $N$, $N'$의 내부 직합이면, $P$가 사영 가군인 것은 정확히 $N$과 $N'$이 둘 다 사영 가군일 때이다.
5. (짧은 완전열) $P$가 사영 가군이라 하자.
   - (i) $P$는 유한 표시이다.
   - (ii) 짧은 완전열 $0 \to M' \xrightarrow{\varphi} M \xrightarrow{\psi} P \to 0$은 모두 갈라진다. 따라서 $M \cong M' \oplus P$이다.
   - (iii) (ii)에서 $M$이 사영 가군인 것은 정확히 $M'$이 사영 가군일 때이다.
6. (준동형의 가군) $\operatorname{ModHom}_R$을 $\operatorname{ModHom}$으로 줄여 쓴다. $P$가 사영 가군이라 하자.
   - (i) $\psi : N \to N''$이 전사 $R$-준동형이면 $\psi_* : \operatorname{ModHom}(P, N) \to \operatorname{ModHom}(P, N'')$도 전사이다.
   - (ii) $N' \xrightarrow{\varphi} N \xrightarrow{\psi} N''$이 $N$에서 완전하면
     $$
     \begin{aligned}
     &\operatorname{ModHom}(P, N') \\
     &\quad \xrightarrow{\varphi_*} \operatorname{ModHom}(P, N) \\
     &\quad \xrightarrow{\psi_*} \operatorname{ModHom}(P, N'')
     \end{aligned}
     $$
     은 가운데에서 완전하다.
   - (iii) $0 \to N' \xrightarrow{\varphi} N \xrightarrow{\psi} N'' \to 0$이 짧은 완전열이면
     $$
     \begin{aligned}
     0 &\to \operatorname{ModHom}(P, N') \\
     &\xrightarrow{\varphi_*} \operatorname{ModHom}(P, N) \\
     &\xrightarrow{\psi_*} \operatorname{ModHom}(P, N'') \to 0
     \end{aligned}
     $$
     도 짧은 완전열이다.
   - (iv) 거꾸로 $L$이 유한생성 $R$-가군이고, 모든 짧은 완전열 $0 \to N' \xrightarrow{\varphi} N \xrightarrow{\psi} N'' \to 0$에서 $\psi_* : \operatorname{ModHom}(L, N) \to \operatorname{ModHom}(L, N'')$이 전사이면 $L$은 사영 가군이다.
7. (자유 가군이 아닌 사영 가군) $R$가 [[ring-examples|환의 예]]의 (3)의 환 $\mathbb{Z}_6$이면, $\mathbb{Z}_6$-가군 $\mathbb{Z}_6$은 부분가군 $\{[0], [2], [4]\}$와 $\{[0], [3]\}$의 내부 직합이다. 이 두 부분가군은 사영 가군이지만 자유 가군이 아니다.
8. (사영 가군이 아닌 유한생성 가군) $n \ge 2$인 정수 $n$에 대하여 $\mathbb{Z}$-가군 [[integers-modulo-n|법 n의 정수]] $\mathbb{Z}_n$은 사영 가군이 아니다.
:::

:::english
Let $R$ be a commutative ring with unity in the sense of the entry on modules. $R$-modules and zero modules are those of that entry, $R$-homomorphisms, isomorphisms and the identity function $i_M$ are those of the entry on module homomorphisms, and finitely generated is as in the entry on generated submodules. $R^n$ ($n \ge 0$), direct sums, the inclusions $\iota_k$ and the projections $\operatorname{pr}_k$ are those of the entry on finite direct sums, internal direct sums are those of the entry on internal direct sums, and free modules (modules having a basis of finite length) are those of the entry on free modules. Exact and short exact sequences are those of the entry on exact sequences, splitting is as in the entry on split short exact sequences, finitely presented is as in the entry on finitely presented modules, and $\operatorname{ModHom}_R$ and $\psi_*$ are those of the entry on modules of homomorphisms.

**Lifts.** If $\pi : M \to N$ and $\varphi : P \to N$ are $R$-homomorphisms, an $R$-homomorphism $\psi : P \to M$ with $\pi \circ \psi = \varphi$ is called a **lift** of $\varphi$ along $\pi$.

**Projective modules.** A finitely generated $R$-module $P$ is a **projective module** if and only if for all $R$-modules $M$, $N$, all surjective $R$-homomorphisms $\pi : M \to N$ and all $R$-homomorphisms $\varphi : P \to N$ there is a lift of $\varphi$ along $\pi$. Here $M$ and $N$ need not be finitely generated. This course uses the term projective module only for finitely generated modules. Thus "projective module" always means a finitely generated projective module.

1. (Equivalent conditions) For a finitely generated $R$-module $P$ the following four are equivalent.
   - (i) $P$ is a projective module.
   - (ii) For every $R$-module $M$ and every surjective $R$-homomorphism $\rho : M \to P$ there is an $R$-homomorphism $s : P \to M$ with $\rho \circ s = i_P$.
   - (iii) There are an $R$-module $Q$ and an integer $n \ge 0$ with $P \oplus Q \cong R^n$.
   - (iv) There are an integer $n \ge 0$ and $R$-homomorphisms $\rho : R^n \to P$, $s : P \to R^n$ with $\rho \circ s = i_P$.

   If an $R$-module $P$, not assumed to be finitely generated, satisfies (iii) or (iv), then $P$ is finitely generated and hence a projective module.
2. (Isomorphism) If $P$ is a projective module and $P \cong P'$, then $P'$ is a projective module.
3. (Free modules) Free modules are projective modules. In particular the zero module, $R$, and $R^n$ for every $n \ge 0$ are projective modules.
4. (Direct sums)
   - (i) If $n$ is an integer with $n \ge 0$ and $P_1, \dots, P_n$ is a sequence of $R$-modules, then $\bigoplus_{i=1}^{n} P_i$ is a projective module if and only if every $P_i$ is a projective module.
   - (ii) If an $R$-module $P$ is the internal direct sum of two submodules $N$, $N'$, then $P$ is a projective module if and only if both $N$ and $N'$ are projective modules.
5. (Short exact sequences) Let $P$ be a projective module.
   - (i) $P$ is finitely presented.
   - (ii) Every short exact sequence $0 \to M' \xrightarrow{\varphi} M \xrightarrow{\psi} P \to 0$ splits. Hence $M \cong M' \oplus P$.
   - (iii) In (ii), $M$ is a projective module if and only if $M'$ is a projective module.
6. (Modules of homomorphisms) Write $\operatorname{ModHom}$ for $\operatorname{ModHom}_R$. Let $P$ be a projective module.
   - (i) If $\psi : N \to N''$ is a surjective $R$-homomorphism, then $\psi_* : \operatorname{ModHom}(P, N) \to \operatorname{ModHom}(P, N'')$ is also surjective.
   - (ii) If $N' \xrightarrow{\varphi} N \xrightarrow{\psi} N''$ is exact at $N$, then
     $$
     \begin{aligned}
     &\operatorname{ModHom}(P, N') \\
     &\quad \xrightarrow{\varphi_*} \operatorname{ModHom}(P, N) \\
     &\quad \xrightarrow{\psi_*} \operatorname{ModHom}(P, N'')
     \end{aligned}
     $$
     is exact in the middle.
   - (iii) If $0 \to N' \xrightarrow{\varphi} N \xrightarrow{\psi} N'' \to 0$ is a short exact sequence, then
     $$
     \begin{aligned}
     0 &\to \operatorname{ModHom}(P, N') \\
     &\xrightarrow{\varphi_*} \operatorname{ModHom}(P, N) \\
     &\xrightarrow{\psi_*} \operatorname{ModHom}(P, N'') \to 0
     \end{aligned}
     $$
     is also a short exact sequence.
   - (iv) Conversely, if $L$ is a finitely generated $R$-module and $\psi_* : \operatorname{ModHom}(L, N) \to \operatorname{ModHom}(L, N'')$ is surjective for every short exact sequence $0 \to N' \xrightarrow{\varphi} N \xrightarrow{\psi} N'' \to 0$, then $L$ is a projective module.
7. (Projective modules that are not free) If $R$ is the ring $\mathbb{Z}_6$ of (3) of the entry on examples of rings, the $\mathbb{Z}_6$-module $\mathbb{Z}_6$ is the internal direct sum of the submodules $\{[0], [2], [4]\}$ and $\{[0], [3]\}$. These two submodules are projective modules but not free modules.
8. (Finitely generated modules that are not projective) For every integer $n \ge 2$, the $\mathbb{Z}$-module $\mathbb{Z}_n$ of integers modulo $n$ is not a projective module.
:::

## 직관

기저가 있는 가군에서 준동형을 만들기는 쉽습니다. 기저의 원소마다 보낼 곳을 정하면 되고, 지켜야 할 관계식이 없기 때문입니다. 그래서 전사 $\pi : M \to N$이 있을 때 $N$으로 가는 준동형을 $M$으로 가는 준동형으로 올릴 수도 있습니다. 기저의 원소가 간 곳의 원상을 하나씩 정하면 됩니다. 사영 가군은 기저 대신 이 올림의 성질만 요구한 가군입니다.

올림은 몫에서 적은 답을 원래 가군의 답으로 되돌려 적는 일과 비슷합니다. $N$은 $M$에서 몇 가지 차이를 무시한 것이고, 올림은 무시한 부분을 다시 채우되 $P$의 관계식을 모두 지키는 것입니다. $\mathbb{Z}$-가군 $\mathbb{Z}_n$에서는 $[1]$을 $n$배하면 $0$이라는 관계식이 있는데, $\mathbb{Z}$로 올리려면 $n$배해서 $0$이 되는 정수가 필요합니다. $0$밖에 없으므로 올리지 못합니다.

(1)은 이 성질이 자유 가군의 직합인자라는 말과 같다고 합니다. 자유 가군에서 나가는 준동형은 올릴 수 있고, 직합인자에서 나가는 준동형은 나머지 인자에서 $0$으로 두어 전체로 넓힐 수 있습니다. 넓혀서 올린 뒤 다시 인자로 제한하면 됩니다. 관계식이 있더라도 그 관계식이 직합의 나머지 인자를 잘라 낸 데서 온 것이라면 올림을 막지 않습니다.

직합인자가 자유 가군이 아닐 수 있다는 것이 벡터공간과 다른 점입니다. (7)에서 $\mathbb{Z}_6$을 둘로 나눈 조각은 원소가 세 개, 두 개입니다. $\mathbb{Z}_6$ 위의 자유 가군이 되기에는 너무 작습니다.

이 강의는 무한생성 가군의 사영성을 다루지 않습니다. 여기서 쓰는 올림은 유한 개의 원소의 원상만 정하면 됩니다.

## 증명

:::idea
직합인자이면 자유 가군으로 넓혀 올린 뒤 제한한다. 거꾸로 올림이 있으면 생성원이 주는 전사 $R^n \to P$에서 $i_P$를 올린다. 나머지는 이 두 방향을 바꾸어 쓴 것이다.
:::

:::hint
$P$를 생성하는 유한 개의 원소가 주는 전사 $\rho : R^n \to P$에서 어떤 준동형 $P \to P$를 올리면 (iv)를 얻는가?
:::

:::hint
(4)에서 $\bigoplus P_i$에서 나가는 준동형의 올림을 $\iota_k$에 합성해 보라. $\varphi : P_k \to N$은 어떻게 직합 전체로 넓히는가?
:::

:::hint
(8)에서 전사 $\mathbb{Z} \to \mathbb{Z}_n$을 거슬러 $i_{\mathbb{Z}_n}$을 올린다면 $[1]$은 어디로 가야 하는가?
:::

:::proof
**1의 증명.** (i)이면 (ii)이다. $\rho : M \to P$에 대한 $i_P$의 올림이 $s$이다.

(ii)이면 (iv)이다. $P$가 유한생성이므로 [[finitely-generated-module-is-quotient-of-free|유한생성 가군은 자유 가군의 몫]]의 (2)에 의해 $0$ 이상인 정수 $n$과 전사 $R$-준동형 $\rho : R^n \to P$가 있다. (ii)를 $\rho$에 쓴다.

(iv)이면 (iii)이다. $\rho \circ s = i_P$이므로 $\rho$는 전사이다. 가군의 완전열과 짧은 완전열의 (4)의 (ii)에 의해 $0 \to \operatorname{Ker} \rho \to R^n \xrightarrow{\rho} P \to 0$은 짧은 완전열이고, $s$가 그 단면이므로 갈라진다. 갈라지는 짧은 완전열의 (1)에 의해 $R^n \cong \operatorname{Ker} \rho \oplus P$이고, 가군의 유한 직합의 (10)에 의해 $R^n \cong P \oplus \operatorname{Ker} \rho$이다. $Q = \operatorname{Ker} \rho$로 둔다.

(iii)이면 $P$는 유한생성이고 (i)이다. $\theta : P \oplus Q \to R^n$이 동형사상이라 하자. $\operatorname{pr}_1 \circ \theta^{-1} : R^n \to P$는 전사이므로 유한생성 가군은 자유 가군의 몫의 (2)에 의해 $P$는 유한생성이다. $\pi : M \to N$이 전사 $R$-준동형이고 $\varphi : P \to N$이 $R$-준동형이라 하자. $\alpha = \varphi \circ \operatorname{pr}_1 \circ \theta^{-1} : R^n \to N$으로 둔다. $R^n$에는 길이 $n$인 기저가 있고 $\operatorname{Ran} \alpha \subseteq N = \operatorname{Ran} \pi$이므로, 유한 표시 가군의 (2)에 의해 $\pi \circ \gamma = \alpha$인 $R$-준동형 $\gamma : R^n \to M$이 있다. $\psi = \gamma \circ \theta \circ \iota_1 : P \to M$으로 두면
$$
\begin{aligned}
\pi \circ \psi &= \varphi \circ \operatorname{pr}_1 \circ \theta^{-1} \circ \theta \circ \iota_1 \\
&= \varphi \circ \operatorname{pr}_1 \circ \iota_1 = \varphi
\end{aligned}
$$
이다.

(iv)에서 (iii)을, (iii)에서 (i)을 얻을 때 $P$가 유한생성이라는 가정을 쓰지 않았으므로 마지막 문장도 성립한다.

**2의 증명.** $\lambda : P \to P'$이 동형사상이라 하자. [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (6)의 (iii)에 의해 $P'$은 유한생성이다. $\pi : M \to N$이 전사이고 $\varphi : P' \to N$이면 $\pi \circ \psi = \varphi \circ \lambda$인 $\psi : P \to M$이 있고, $\psi \circ \lambda^{-1}$이 $\varphi$의 올림이다.

**3의 증명.** $F$가 자유 가군이면 자유 가군과 기저의 보편 성질의 (1)에 의해 동형사상 $\rho : R^n \to F$가 있는 $n \ge 0$이 있다. $s = \rho^{-1}$로 두면 (1)의 (iv)가 성립한다. 같은 항목의 (1)에 의해 영가군, $R$, $R^n$은 자유 가군이다.

**4의 증명.** (i) $\bigoplus_{i=1}^{n} P_i$가 사영 가군이라 하고 $1 \le k \le n$이라 하자. $\operatorname{pr}_k$가 전사이므로 가군 준동형의 핵과 상의 (4)에 의해 $P_k$는 유한생성이다. $\pi : M \to N$이 전사이고 $\varphi : P_k \to N$이면, $\pi$에 대한 $\varphi \circ \operatorname{pr}_k$의 올림 $\psi$가 있다. $\pi \circ \psi \circ \iota_k = \varphi \circ \operatorname{pr}_k \circ \iota_k = \varphi$이므로 $\psi \circ \iota_k$는 $\varphi$의 올림이다. 따라서 $P_k$는 사영 가군이다.

거꾸로를 $n$에 대한 귀납으로 보인다. $n = 0$이면 직합은 영가군이고 (3)에 의해 사영 가군이다. 두 가군의 경우를 먼저 보인다. $P$, $P'$이 사영 가군이면 유한생성 가군은 자유 가군의 몫의 (3)의 (ii)에 의해 $P \oplus P'$은 유한생성이다. $\pi : M \to N$이 전사이고 $\varphi : P \oplus P' \to N$이면, $\varphi \circ \iota_1$의 올림 $\psi_1$과 $\varphi \circ \iota_2$의 올림 $\psi_2$가 있다. $\psi(x, x') = \psi_1(x) + \psi_2(x')$으로 정한 $\psi$는 가군의 유한 직합의 (5)의 (i)에 의해 $R$-준동형이고, $\pi(\psi(x, x')) = \varphi(x, 0) + \varphi(0, x') = \varphi(x, x')$이다. 따라서 $P \oplus P'$은 사영 가군이다. 이제 $P_1, \dots, P_{n+1}$이 모두 사영 가군이고 $\bigoplus_{i=1}^{n} P_i$가 사영 가군이라 하자. 가군의 유한 직합의 (9)의 (i)에 의해 $\bigoplus_{i=1}^{n+1} P_i \cong \bigl(\bigoplus_{i=1}^{n} P_i\bigr) \oplus P_{n+1}$이고, 두 가군의 경우와 (2)에 의해 이것은 사영 가군이다.

(ii) 부분가군의 내부 직합의 (2)에 의해 합 준동형 $N \oplus N' \to P$는 동형사상이다. (2)와 (i)을 쓴다.

**5의 증명.** (i) (1)의 (iii)에 의해 $P \oplus Q \cong R^n$인 $Q$와 $n$이 있다. 유한 표시 가군의 (6)의 (i)에 의해 $R^n$은 유한 표시이고, 유한 표시라는 것은 동형으로 옮겨지므로 $P \oplus Q$도 유한 표시이다. 같은 항목의 (5)에 의해 $P$는 유한 표시이다.

(ii) $\psi$가 전사이므로 (1)의 (ii)에 의해 $\psi \circ s = i_P$인 $R$-준동형 $s$가 있다. 이것이 단면이므로 갈라지고, 갈라지는 짧은 완전열의 (1)에 의해 $M \cong M' \oplus P$이다.

(iii) (ii)와 (2)에 의해 $M$이 사영 가군인 것은 정확히 $M' \oplus P$가 사영 가군일 때이다. $P$가 사영 가군이므로 (4)의 (i)에 의해 이것은 정확히 $M'$이 사영 가군일 때이다.

**6의 증명.** (i) $\varphi \in \operatorname{ModHom}(P, N'')$이면 $\psi$에 대한 $\varphi$의 올림 $\beta$가 있고 $\psi_*(\beta) = \varphi$이다.

(ii) $\psi \circ \varphi$는 영 준동형이므로 $\operatorname{Ran} \varphi_* \subseteq \operatorname{Ker} \psi_*$이다. 거꾸로 $\alpha : P \to N$이 $R$-준동형이고 $\psi \circ \alpha$가 영 준동형이라 하자. $\operatorname{Ran} \alpha \subseteq \operatorname{Ker} \psi = \operatorname{Ran} \varphi$이므로 가군 준동형의 (5)의 (ii)에 의해 $\alpha$를 $P \to \operatorname{Ran} \varphi$로, $\varphi$를 전사 $N' \to \operatorname{Ran} \varphi$로 선언할 수 있고 둘 다 $R$-준동형이다. $P$가 사영 가군이므로 $\varphi \circ \beta = \alpha$인 $R$-준동형 $\beta : P \to N'$이 있다. 곧 $\alpha = \varphi_*(\beta)$이다.

(iii) [[left-exactness-of-hom|준동형 가군의 왼쪽 완전성]]의 (2)에 의해 오른쪽 끝의 $0$을 뺀 열이 완전하고, (i)에 의해 $\psi_*$는 전사이다. 가군의 완전열과 짧은 완전열의 (1)의 (ii)에 의해 전체가 완전하다.

(iv) $\pi : M \to N$이 전사 $R$-준동형이고 $\varphi : L \to N$이 $R$-준동형이라 하자. 가군의 완전열과 짧은 완전열의 (4)의 (ii)에 의해 $0 \to \operatorname{Ker} \pi \to M \xrightarrow{\pi} N \to 0$은 짧은 완전열이다. 가정에 의해 $\pi_*$가 전사이므로 $\pi \circ \psi = \pi_*(\psi) = \varphi$인 $\psi$가 있다.

**7의 증명.** $P = \{[0], [2], [4]\}$, $Q = \{[0], [3]\}$이라 하자. 생성한 부분가군과 유한생성 가군의 표기로 $P = \mathbb{Z}_6[2]$이고 $Q = \mathbb{Z}_6[3]$이므로 둘은 부분가군이다. 모든 $x \in \mathbb{Z}_6$에서 $x = [4]x + [3]x$이고 $[4]x \in P$, $[3]x \in Q$이므로 $P + Q = \mathbb{Z}_6$이며, $P \cap Q = \{[0]\}$이다. 부분가군의 내부 직합의 (3)에 의해 $\mathbb{Z}_6$은 $P$와 $Q$의 내부 직합이다. (3)과 (4)의 (ii)에 의해 $P$와 $Q$는 사영 가군이다.

$[3]$은 $P$의 모든 원소를 $[0]$으로 보내고 $[2]$는 $Q$의 모든 원소를 $[0]$으로 보내므로, [[cyclic-module-and-annihilator|소멸 아이디얼]] $\operatorname{Ann}_{\mathbb{Z}_6}(P)$와 $\operatorname{Ann}_{\mathbb{Z}_6}(Q)$는 $\{[0]\}$이 아니다. $P$와 $Q$는 영가군이 아니므로 자유 가군과 기저의 보편 성질의 (5)에 의해 자유 가군이 아니다.

**8의 증명.** $\mathbb{Z}_n$은 $[1]$로 생성되므로 유한생성이다. [[module-homomorphism-examples|가군 준동형의 예]]의 (2)에 의해 $\rho(a) = [a]$로 정한 $\rho : \mathbb{Z} \to \mathbb{Z}_n$은 $\mathbb{Z}$-준동형이고 전사이다. $\rho \circ s = i_{\mathbb{Z}_n}$인 $\mathbb{Z}$-준동형 $s$가 있다고 하고 $y = s([1])$이라 하자. $ny = s([n]) = s([0]) = 0$이므로 $y = 0$이고 $[1] = \rho(y) = [0]$이다. $n \ge 2$이므로 모순이다. 따라서 (1)의 (ii)가 성립하지 않고, $\mathbb{Z}_n$은 사영 가군이 아니다.
:::

## 예시와 반례

:::example[기저가 없는 가군에서의 올림]
$R = \mathbb{Z}_6$이고 $P = \{[0], [2], [4]\}$라 합시다. $\pi(x) = [2]x$로 정한 $\pi : \mathbb{Z}_6 \to P$는 전사입니다. $\pi$에 대한 $i_P$의 올림은 $\psi(x) = [2]x$로 정한 $\psi : P \to \mathbb{Z}_6$입니다. $P$의 원소 $x$에서 $\pi(\psi(x)) = [4]x$이고, $[4][2] = [8] = [2]$, $[4][4] = [16] = [4]$이기 때문입니다. $P$의 생성원 $[2]$에는 $[3][2] = [0]$이라는 관계식이 있지만 $\psi([2]) = [4]$도 같은 관계식을 지킵니다.
:::

:::example[환에 따라 달라지는 사영성]
$Q = \{[0], [3]\} \subseteq \mathbb{Z}_6$은 $\mathbb{Z}_6$-가군으로는 (7)에 의해 사영 가군입니다. 같은 덧셈군을 $\mathbb{Z}$-가군으로 보면 $[a]_2$를 $[3a]_6$으로 보내는 $\mathbb{Z}$-가군의 동형사상 $\mathbb{Z}_2 \to Q$가 있습니다([[module-homomorphism-examples|가군 준동형의 예]]의 (4)). 여기서 $[a]_n$은 $\mathbb{Z}_n$의 원소입니다. (8)과 (2)에 의해 $Q$는 $\mathbb{Z}$-가군으로는 사영 가군이 아닙니다. 사영 가군인지는 덧셈군만으로 정해지지 않습니다.
:::

:::counterexample[전사가 아닌 준동형에 대한 올림]
$\mathbb{Z}$-가군 $\mathbb{Z}$는 (3)에 의해 사영 가군입니다. $\pi : \mathbb{Z} \to \mathbb{Z}$가 $\pi(a) = 2a$이면 $\pi$에 대한 $i_{\mathbb{Z}}$의 올림은 없습니다. 올림 $\psi$가 있다면 $2\psi(1) = 1$이어야 하기 때문입니다. 정의에서 $\pi$가 전사라는 조건을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$R$가 체이면 유한생성 $R$-가군 가운데 사영 가군이 아닌 것이 있는가?]
없습니다. [[free-module|자유 가군과 기저의 보편 성질]]의 (6)에 의해 체 위의 유한생성 가군은 자유 가군이고, (3)에 의해 사영 가군입니다.
:::

:::check[$\mathbb{Z}_4$-가군 $\mathbb{Z}_4$의 부분가군 $\{[0], [2]\}$는 사영 가군인가?]
아닙니다. $\rho(x) = [2]x$로 정한 $\rho : \mathbb{Z}_4 \to \{[0], [2]\}$는 전사입니다. $\rho \circ s$가 항등함수인 준동형 $s$가 있고 $y = s([2])$라 하면 $[2]y = s([2][2]) = s([0]) = [0]$입니다. 그러면 $\rho(y) = [0]$이어서 $[2]$와 다릅니다. 따라서 (1)의 (ii)가 성립하지 않습니다. 사영 가군의 부분가군이 사영 가군이 아닐 수 있다는 예입니다.
:::
