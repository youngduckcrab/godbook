---
title: 바에르 조건과 준동형의 확장
title_en: Baer's Condition and Extension of Homomorphisms
aliases: [바에르 조건, 바에르의 판정법, 준동형의 확장, "Baer's criterion", Baer condition, extension of module homomorphisms]
kind: theorem
field: ring-theory
msc: ["13C11", "16D50"]
level: undergrad
summary: "아이디얼에서 나가는 준동형이 모두 환 전체로 넓혀지는 가군을 바에르 조건을 만족한다고 한다. 부분가군에 원소 하나를 덧붙일 때 준동형이 넓혀지는 조건을 적고, 바에르 조건이 유한생성 가군의 부분가군에서 나가는 준동형이 모두 넓혀진다는 것과 같음을 보인다."
requires: [ideal, integers-modulo-n, module, submodule, module-homomorphism, kernel-and-image-of-module-homomorphism, generated-submodule, sum-and-intersection-of-submodules, direct-sum-of-modules, exact-sequence-of-modules, split-exact-sequence, module-of-homomorphisms, left-exactness-of-hom, finitely-generated-projective-module]
proof: full
sources:
  - ref: stacks-project-more-algebra
    loc: "Injective modules 절(Section 01D8), Definition 0AVD 와 이어지는 설명, more-algebra.tex:13717–13729; Lemma 0AVF, 13786–13851"
    checked: original
    note: "Lemma 0AVF 의 (3)이 바에르 조건이고, 출처는 이것이 단사 가군이라는 것(Definition 0AVD)과 같음을 초른의 보조정리로 증명한다. Definition 0AVD 는 그 가군으로 가는 준동형을 만드는 함자가 완전하다는 것으로 정의하며, 바로 뒤의 설명이 이것을 부분가군에서 준동형이 넓혀진다는 말로 바꾼다. (2)와 (3)은 그 증명의 마지막 문단, 곧 원소 하나를 덧붙이는 단계이다. 여기서는 그 단계를 유한 번 되풀이하는 (4)까지만 싣고, 단사 가군이라는 말은 쓰지 않는다."
  - ref: mathlib4-modules
    loc: "Mathlib/Algebra/Module/Injective.lean:69–83, 257–368"
    checked: original
    note: "Module.Baer 의 정의가 바에르 조건이고, of_equiv 와 congr 가 (6)의 동형에 관한 부분이다. ExtensionOfMaxAdjoin 의 보조정리들이 (3)의 한 단계를 형식화한 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이라 하자. [[ideal|아이디얼]] $I$는 $R$-가군 $R$의 [[submodule|부분가군]]으로 본다. $R$-준동형, 제한, 동형사상은 [[module-homomorphism|가군 준동형]]의 것, 부분가군의 합 $N + N'$은 [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 것, $Rm$과 $\operatorname{span}_R$, 유한생성은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이다. 짧은 완전열은 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것, 갈라진다는 말은 [[split-exact-sequence|갈라지는 짧은 완전열]]의 것, $\operatorname{ModHom}_R$과 $\varphi^*$는 [[module-of-homomorphisms|준동형의 가군]]의 것이다. $E$는 $R$-가군이다.

**확장.** $N$이 $R$-가군 $M$의 부분가군이고 $f : N \to E$가 $R$-준동형일 때, 모든 $x \in N$에서 $g(x) = f(x)$인 $R$-준동형 $g : M \to E$를 $f$의 $M$으로의 **확장**(extension)이라 한다.

**바에르 조건.** $R$의 모든 아이디얼 $I$와 모든 $R$-준동형 $f : I \to E$에 대하여 $f$의 $R$로의 확장이 있을 때, $E$가 **바에르 조건**(Baer's condition)을 만족한다고 한다.

1. (원소로 적기) $I$가 $R$의 아이디얼이고 $f : I \to E$가 $R$-준동형이면, $f$의 $R$로의 확장이 있는 것은 정확히 모든 $a \in I$에서 $f(a) = ae$인 $e \in E$가 있을 때이다.
2. (원소 하나를 덧붙이기) $M$이 $R$-가군이고 $N$이 그 부분가군이며 $m \in M$이 $M = N + Rm$을 만족한다고 하자. $I = \{r \in R : rm \in N\}$으로 두면 $I$는 $R$의 아이디얼이다. $f : N \to E$가 $R$-준동형이고 $e \in E$라 하자. $g(m) = e$인 $f$의 확장 $g : M \to E$가 있는 것은 정확히 모든 $r \in I$에서 $f(rm) = re$일 때이다. 그때 그런 $g$는 하나뿐이고, 모든 $x \in N$, $r \in R$에서 $g(x + rm) = f(x) + re$이다. ($E$가 바에르 조건을 만족하지 않아도 된다.)
3. (바에르 조건이 있을 때) (2)에서 $E$가 바에르 조건을 만족하면 $f$의 $M$으로의 확장이 있다.
4. (유한 번 덧붙이기) $E$가 바에르 조건을 만족하고, $N$이 $R$-가군 $M$의 부분가군이며 $M = N + \operatorname{span}_R(m_1, \dots, m_n)$인 $n \ge 0$과 $m_1, \dots, m_n \in M$이 있다고 하자. 그러면 모든 $R$-준동형 $N \to E$는 $M$으로의 확장을 갖는다. 특히 $M$이 유한생성이면 모든 부분가군 $N$에서 그렇다.
5. (유한생성 가군으로 적기) 다음 셋은 서로 같다.
   - (i) $E$는 바에르 조건을 만족한다.
   - (ii) 모든 유한생성 $R$-가군 $M$과 그 모든 부분가군 $N$에서, 모든 $R$-준동형 $N \to E$는 $M$으로의 확장을 갖는다.
   - (iii) $M$이 유한생성인 모든 짧은 완전열 $0 \to M' \xrightarrow{\varphi} M \xrightarrow{\psi} M'' \to 0$에서
     $$
     \begin{aligned}
     0 &\to \operatorname{ModHom}_R(M'', E) \\
     &\xrightarrow{\psi^*} \operatorname{ModHom}_R(M, E) \\
     &\xrightarrow{\varphi^*} \operatorname{ModHom}_R(M', E) \to 0
     \end{aligned}
     $$
     은 짧은 완전열이다.
6. (동형과 유한 직합) $E$가 바에르 조건을 만족하고 $E \cong E'$이면 $E'$도 바에르 조건을 만족한다. $n \ge 0$이고 $E_1, \dots, E_n$이 $R$-가군의 열이면, [[direct-sum-of-modules|직합]] $\bigoplus_{k=1}^{n} E_k$가 바에르 조건을 만족하는 것은 정확히 모든 $E_k$가 바에르 조건을 만족할 때이다.
7. (갈라짐) $E$가 바에르 조건을 만족하고 $0 \to E \xrightarrow{\varphi} M \xrightarrow{\psi} M'' \to 0$이 $M''$이 유한생성인 짧은 완전열이면, 이 짧은 완전열은 갈라진다.
8. (예)
   - (i) $R$가 체이면 모든 $R$-가군은 바에르 조건을 만족한다.
   - (ii) $\mathbb{Z}$-가군 $\mathbb{Z}$와, $n \ge 2$인 정수 $n$에서 $\mathbb{Z}$-가군 [[integers-modulo-n|법 n의 정수]] $\mathbb{Z}_n$은 바에르 조건을 만족하지 않는다.
   - (iii) $n \ge 2$인 정수 $n$에서 $\mathbb{Z}_n$-가군 $\mathbb{Z}_n$은 바에르 조건을 만족한다.

이 강의는 (4)보다 넓은 $M$에서 확장이 있는지를 일반적으로 다루지 않는다.
:::

:::english
Let $R$ be a commutative ring with unity in the sense of the entry on modules. An ideal $I$ is regarded as a submodule of the $R$-module $R$. $R$-homomorphisms, restrictions and isomorphisms are those of the entry on module homomorphisms, the sum $N + N'$ of submodules is that of the entry on sums and intersections of submodules, and $Rm$, $\operatorname{span}_R$ and finitely generated are those of the entry on generated submodules. Short exact sequences are those of the entry on exact sequences, split is as in the entry on split short exact sequences, and $\operatorname{ModHom}_R$ and $\varphi^*$ are those of the entry on modules of homomorphisms. $E$ is an $R$-module.

**Extensions.** Let $N$ be a submodule of an $R$-module $M$ and $f : N \to E$ an $R$-homomorphism. An $R$-homomorphism $g : M \to E$ with $g(x) = f(x)$ for all $x \in N$ is called an **extension** of $f$ to $M$.

**Baer's condition.** $E$ is said to satisfy **Baer's condition** if for every ideal $I$ of $R$ and every $R$-homomorphism $f : I \to E$ there is an extension of $f$ to $R$.

1. (In terms of elements) If $I$ is an ideal of $R$ and $f : I \to E$ is an $R$-homomorphism, there is an extension of $f$ to $R$ if and only if there is $e \in E$ with $f(a) = ae$ for all $a \in I$.
2. (Adjoining one element) Let $M$ be an $R$-module, $N$ a submodule and $m \in M$ with $M = N + Rm$. Put $I = \{r \in R : rm \in N\}$. Then $I$ is an ideal of $R$. Let $f : N \to E$ be an $R$-homomorphism and $e \in E$. There is an extension $g : M \to E$ of $f$ with $g(m) = e$ if and only if $f(rm) = re$ for all $r \in I$. In that case there is only one such $g$, and $g(x + rm) = f(x) + re$ for all $x \in N$, $r \in R$. ($E$ need not satisfy Baer's condition.)
3. (With Baer's condition) If in (2) $E$ satisfies Baer's condition, there is an extension of $f$ to $M$.
4. (Adjoining finitely many elements) Let $E$ satisfy Baer's condition, let $N$ be a submodule of an $R$-module $M$, and suppose there are $n \ge 0$ and $m_1, \dots, m_n \in M$ with $M = N + \operatorname{span}_R(m_1, \dots, m_n)$. Then every $R$-homomorphism $N \to E$ has an extension to $M$. In particular this holds for every submodule $N$ if $M$ is finitely generated.
5. (In terms of finitely generated modules) The following three are equivalent.
   - (i) $E$ satisfies Baer's condition.
   - (ii) For every finitely generated $R$-module $M$ and every submodule $N$ of it, every $R$-homomorphism $N \to E$ has an extension to $M$.
   - (iii) For every short exact sequence $0 \to M' \xrightarrow{\varphi} M \xrightarrow{\psi} M'' \to 0$ with $M$ finitely generated,
     $$
     \begin{aligned}
     0 &\to \operatorname{ModHom}_R(M'', E) \\
     &\xrightarrow{\psi^*} \operatorname{ModHom}_R(M, E) \\
     &\xrightarrow{\varphi^*} \operatorname{ModHom}_R(M', E) \to 0
     \end{aligned}
     $$
     is a short exact sequence.
6. (Isomorphisms and finite direct sums) If $E$ satisfies Baer's condition and $E \cong E'$, then $E'$ satisfies Baer's condition. If $n \ge 0$ and $E_1, \dots, E_n$ is a sequence of $R$-modules, the direct sum $\bigoplus_{k=1}^{n} E_k$ satisfies Baer's condition if and only if every $E_k$ does.
7. (Splitting) If $E$ satisfies Baer's condition and $0 \to E \xrightarrow{\varphi} M \xrightarrow{\psi} M'' \to 0$ is a short exact sequence with $M''$ finitely generated, then this short exact sequence splits.
8. (Examples)
   - (i) If $R$ is a field, every $R$-module satisfies Baer's condition.
   - (ii) The $\mathbb{Z}$-module $\mathbb{Z}$ and, for integers $n \ge 2$, the $\mathbb{Z}$-module $\mathbb{Z}_n$ of integers modulo $n$ do not satisfy Baer's condition.
   - (iii) For integers $n \ge 2$ the $\mathbb{Z}_n$-module $\mathbb{Z}_n$ satisfies Baer's condition.

This course does not treat in general whether extensions exist for modules $M$ wider than those in (4).
:::

## 직관

[[finitely-generated-projective-module|유한생성 사영 가군]]은 전사를 거슬러 준동형을 올릴 수 있는 가군이었습니다. 화살표를 모두 뒤집으면 다른 물음이 됩니다. 부분가군 $N$에서 $E$로 가는 준동형을 더 큰 가군 $M$ 전체로 넓힐 수 있을까요? 체 위의 유한차원 벡터공간에서는 기저를 늘려 넓히면 되지만, 환 위에서는 막히는 일이 있습니다. $2\mathbb{Z}$에서 $\mathbb{Z}$로 가며 $2$를 $1$로 보내는 준동형을 $\mathbb{Z}$ 전체로 넓히려면 $2e = 1$인 정수 $e$가 있어야 합니다.

막히는 곳은 이 예에서처럼 원소 하나를 덧붙일 때 이미 드러납니다. $N$에 $m$을 덧붙이려면 $m$의 값 $e$를 정해야 하는데, $rm$이 $N$에 들어 있는 $r$마다 $f(rm) = re$라는 요구가 붙습니다. 이런 $r$는 아이디얼 $I$를 이루고, 요구 전체는 $r$를 $f(rm)$으로 보내는 준동형 $I \to E$를 $R$로 넓히라는 말과 같습니다. 그래서 아이디얼에서만 확장이 되면 원소 하나를 덧붙이는 일이 언제나 되고, 되풀이하면 유한 개를 덧붙이는 일도 됩니다. 바에르 조건은 큰 가군을 모두 살피는 대신 환의 아이디얼만 살피는 조건입니다.

$M$에 유한 개를 덧붙여 이를 수 없을 때에는 한 걸음씩의 확장을 끝없이 이어 붙여야 하므로 (3)을 되풀이하는 것으로 끝나지 않습니다. 이 항목은 유한 번으로 끝나는 데까지만 말합니다.

## 증명

:::idea
$g(x + rm) = f(x) + re$로 정하고 싶다. 같은 원소를 두 가지로 적었을 때 값이 같다는 것이 바로 $I$ 위의 조건이다.
:::

:::hint
$x + rm = x' + r'm$이면 $r - r'$은 어디에 속하는가?
:::

:::hint
(7)에서 $M$은 $\operatorname{Ran} \varphi$에 원소 몇 개를 덧붙인 것인가? 어떤 준동형 $\operatorname{Ran} \varphi \to E$를 넓히면 되는가?
:::

:::proof
**1의 증명.** 준동형의 가군의 (3)의 (i)에 의해 $R$에서 $E$로의 $R$-준동형은 정확히 어떤 $e \in E$에 대하여 모든 $r \in R$에서 값이 $re$인 함수이다. 이것이 $f$의 확장인 것은 정확히 모든 $a \in I$에서 $f(a) = ae$일 때이다.

**2의 증명.** $I$는 $r$를 $rm$으로 보내는 $R$-준동형 $R \to M$에 의한 $N$의 역상이므로 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (2)에 의해 $R$의 부분가군, 곧 아이디얼이다.

$g$가 $g(m) = e$인 $f$의 확장이면, $r \in I$에서 $rm \in N$이므로 $f(rm) = g(rm) = re$이다. 또 $g(x + rm) = f(x) + re$이고 $M$의 모든 원소가 $x + rm$ 꼴이므로 $g$는 하나뿐이다.

거꾸로 모든 $r \in I$에서 $f(rm) = re$라 하자. $x, x' \in N$, $r, r' \in R$이고 $x + rm = x' + r'm$이면 $(r - r')m = x' - x \in N$이므로 $r - r' \in I$이고
$$
\begin{aligned}
(r - r')e &= f((r - r')m) \\
&= f(x') - f(x)
\end{aligned}
$$
이다. 따라서 $f(x) + re = f(x') + r'e$이다. $M = N + Rm$이므로, $x + rm$에서의 값이 $f(x) + re$인 함수 $g : M \to E$가 있다. $s \in R$이면
$$
\begin{aligned}
&g(s(x + rm) + (x' + r'm)) \\
&\quad = f(sx + x') + (sr + r')e \\
&\quad = s\,g(x + rm) + g(x' + r'm)
\end{aligned}
$$
이므로 $g$는 가군 준동형의 (2)에 의해 $R$-준동형이다. $r = 0$으로 두면 $g$는 $f$의 확장이고, $x = 0$, $r = 1$로 두면 $g(m) = e$이다.

**3의 증명.** $r \in I$를 $f(rm)$으로 보내는 함수 $I \to E$는 $R$-준동형이다. 바에르 조건과 (1)에 의해 모든 $r \in I$에서 $f(rm) = re$인 $e \in E$가 있고, (2)에 의해 확장이 있다.

**4의 증명.** $0 \le k \le n$에서 $N_k = N + \operatorname{span}_R(m_1, \dots, m_k)$로 두면 $N_0 = N$, $N_n = M$이고 $k < n$이면 $N_{k+1} = N_k + Rm_{k+1}$이다. $f$의 $N_k$로의 확장이 있으면 (3)에 의해 그것의 $N_{k+1}$로의 확장이 있고, 이것은 $f$의 확장이다. $k$에 관한 귀납으로 $f$의 $M$으로의 확장이 있다. $M$이 $m_1, \dots, m_n$으로 생성되면 $M = N + \operatorname{span}_R(m_1, \dots, m_n)$이다.

**5의 증명.** (i)이면 (ii)인 것은 (4)이다.

(ii)이면 (iii)이다. 짧은 완전열이 주어지고 $M$이 유한생성이라 하자. [[left-exactness-of-hom|준동형 가군의 왼쪽 완전성]]의 (1)에 의해 $\varphi^*$가 전사인 것만 보이면 된다. $\alpha : M' \to E$가 $R$-준동형이라 하자. $\varphi$는 단사이므로 가군 준동형의 핵과 상의 (6)의 (i)에 의해 $\operatorname{Ran} \varphi$에서 $M'$으로의 동형사상 $\theta$로서 모든 $x \in M'$에서 $\theta(\varphi(x)) = x$인 것이 있다. (ii)에 의해 $\alpha \circ \theta : \operatorname{Ran} \varphi \to E$는 확장 $g : M \to E$를 갖고, $\varphi^*(g) = g \circ \varphi = \alpha$이다.

(iii)이면 (i)이다. $I$가 $R$의 아이디얼이고 $f : I \to E$가 $R$-준동형이라 하자. $\iota : I \to R$가 포함 함수이면 가군의 완전열과 짧은 완전열의 (4)의 (i)에 의해 $0 \to I \xrightarrow{\iota} R \to R/I \to 0$은 짧은 완전열이고 $R$는 유한생성이다. $\iota^*$가 전사이므로 $g \circ \iota = f$인 $g : R \to E$가 있고, $g$는 $f$의 확장이다.

**6의 증명.** $\theta : E \to E'$이 동형사상이고 $f : I \to E'$이 $R$-준동형이면, $\theta^{-1} \circ f$의 확장 $g : R \to E$에 대하여 $\theta \circ g$는 $f$의 확장이다.

$E = \bigoplus_{k=1}^{n} E_k$라 하자. 모든 $E_k$가 바에르 조건을 만족하고 $f : I \to E$가 $R$-준동형이면, (1)에 의해 각 $k$에서 모든 $a \in I$에 대해 $\operatorname{pr}_k(f(a)) = ae_k$인 $e_k \in E_k$가 있다. $k$번째 성분이 $e_k$인 $e \in E$에 대하여 모든 $a \in I$에서 $f(a) = ae$이다. 거꾸로 $E$가 바에르 조건을 만족하고 $f : I \to E_k$가 $R$-준동형이면, 모든 $a \in I$에서 $\iota_k(f(a)) = ae$인 $e \in E$가 있고, $\operatorname{pr}_k$를 쓰면 $f(a) = a\operatorname{pr}_k(e)$이다.

**7의 증명.** $c_1, \dots, c_n$이 $M''$을 생성한다고 하고, 각 $k$에서 $\psi(m_k) = c_k$인 $m_k \in M$을 잡는다. $x \in M$이면 $\psi(x) = \sum_{k=1}^{n} r_k c_k$인 $r_k \in R$가 있고 $x - \sum_{k=1}^{n} r_k m_k \in \operatorname{Ker} \psi = \operatorname{Ran} \varphi$이다. 따라서 $M = \operatorname{Ran} \varphi + \operatorname{span}_R(m_1, \dots, m_n)$이다. 모든 $y \in E$에서 $\theta(\varphi(y)) = y$인 동형사상 $\theta : \operatorname{Ran} \varphi \to E$는 (4)에 의해 확장 $\rho : M \to E$를 갖는다. $\rho \circ \varphi = i_E$이므로 갈라지는 짧은 완전열의 (1)의 (ii)에 의해 갈라진다.

**8의 증명.** (i) $R$가 체이고 $I$가 $R$의 아이디얼이라 하자. $I = \{0\}$이면 (1)에서 $e = 0$으로 둔다. $I$가 $0$이 아닌 원소 $a$를 가지면 $1 = a^{-1}a \in I$이고, $e = f(1)$이면 모든 $b \in I$에서 $f(b) = be$이다.

(ii) $\mathbb{Z}$의 아이디얼 $n\mathbb{Z}$($n \ge 2$)에서 $\mathbb{Z}$로 $nc$를 $c$로 보내는 함수는 $\mathbb{Z}$-준동형이다. 확장이 있으면 (1)에 의해 $1 = ne$인 정수 $e$가 있어야 하는데 $n \ge 2$이므로 그런 $e$는 없다. $nc$를 $[c]$로 보내는 함수 $n\mathbb{Z} \to \mathbb{Z}_n$도 $\mathbb{Z}$-준동형이다. 확장이 있으면 $[1] = ne$인 $e \in \mathbb{Z}_n$이 있어야 하는데, 모든 $e \in \mathbb{Z}_n$에서 $ne = [0]$이고 $[1] \ne [0]$이다.

(iii) $I$가 $\mathbb{Z}_n$의 아이디얼이고 $f : I \to \mathbb{Z}_n$이 $\mathbb{Z}_n$-준동형이라 하자. $\{a \in \mathbb{Z} : [a] \in I\}$는 $n$을 원소로 갖는 $\mathbb{Z}$의 아이디얼이므로 아이디얼의 (7)에 의해 $d\mathbb{Z}$이고 $d \ge 1$, $n = dq$인 정수 $d$, $q$가 있다. $f([d]) = [c]$라 하자. $[qc] = [q]f([d]) = f([qd]) = f([0]) = [0]$이므로 $n = dq$는 $qc$를 나누고, $q \ne 0$이므로 $c = de_0$인 정수 $e_0$이 있다. $I$의 원소는 $[da']$($a' \in \mathbb{Z}$) 꼴이고
$$
\begin{aligned}
f([da']) &= [a'][c] \\
&= [da'][e_0]
\end{aligned}
$$
이므로 $e = [e_0]$이 (1)의 조건을 만족한다.
:::

## 예시와 반례

:::example[넓히는 방법이 여럿일 수 있다]
$R = \mathbb{Z}_4$이고 $E = \mathbb{Z}_4$라 합시다. $I = \{[0], [2]\}$에서 $f([2]) = [2]$인 준동형을 $\mathbb{Z}_4$로 넓히려면 $[2]e = [2]$인 $e$를 고르면 됩니다. $e = [1]$과 $e = [3]$이 모두 되므로 확장이 둘 있습니다. (2)는 $e$를 정했을 때의 확장이 하나뿐이라고 말할 뿐, 확장이 하나뿐이라고 말하지 않습니다.
:::

:::example[환에 따라 달라진다]
덧셈군 $\mathbb{Z}_2$를 $\mathbb{Z}_2$-가군으로 보면 (8)의 (iii)에 의해 바에르 조건을 만족하고, $\mathbb{Z}$-가군으로 보면 (8)의 (ii)에 의해 만족하지 않습니다. 같은 덧셈군이라도 스칼라의 환이 바뀌면 살펴야 하는 아이디얼이 바뀝니다. $\mathbb{Z}_2$의 아이디얼은 $\{[0]\}$과 $\mathbb{Z}_2$뿐이지만 $\mathbb{Z}$에는 $2\mathbb{Z}$가 있습니다.
:::

:::counterexample[바에르 조건이 없으면 갈라지지 않을 수 있다]
$0 \to \mathbb{Z} \xrightarrow{\varphi} \mathbb{Z} \to \mathbb{Z}_2 \to 0$에서 $\varphi(x) = 2x$라 합시다. 오른쪽 끝은 유한생성이지만 갈라지는 짧은 완전열의 (5)에 의해 갈라지지 않습니다. 왼쪽 끝 $\mathbb{Z}$가 바에르 조건을 만족하지 않으므로 (7)을 쓸 수 없는 경우입니다. 갈라지게 하는 $\rho$는 $2$를 $1$로 보내야 하고, 이것은 (8)의 (ii)에서 막힌 바로 그 확장입니다.
:::

## 확인 질문

:::check[(2)에서 $m \in N$이면 조건은 무엇을 말할까요?]
$m \in N$이면 $I = R$이고 $1 \in I$이므로 조건에서 $e = f(m)$이어야 합니다. 이때 $M = N$이고 확장은 $f$ 자신입니다. 값이 이미 정해진 원소의 값은 새로 고를 수 없다는 뜻입니다.
:::

:::check[(2)에서 $I = \{0\}$이면 $e$를 어떻게 고를 수 있을까요?]
조건은 $f(0) = 0$뿐이므로 $E$의 어떤 원소라도 됩니다. $rm \in N$인 $r$가 $0$뿐이면 $m$의 값에 아무 제약이 없습니다. 예컨대 $\mathbb{Z}^2$에서 $N = \mathbb{Z}(1, 0)$이고 $m = (0, 1)$인 경우입니다.
:::
