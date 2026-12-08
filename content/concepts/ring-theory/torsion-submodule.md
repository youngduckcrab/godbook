---
title: 꼬임 부분가군
title_en: Torsion Submodule
aliases: [꼬임 원소, 꼬임 없는 가군, 꼬임 가군, 비틀림 부분가군, torsion element, torsion-free module, torsion module, torsion submodule]
kind: definition
field: ring-theory
msc: ["13C12"]
level: undergrad
summary: 정역 D 위의 가군 M 에서 영이 아닌 스칼라를 곱해 0 이 되는 원소를 꼬임 원소라 하고, 그 전체 M_tor 를 꼬임 부분가군이라 한다. M_tor 는 부분가군이고 M/M_tor 에는 영이 아닌 꼬임 원소가 없다. 준동형은 꼬임 원소를 꼬임 원소로 보내고, 유한 직합의 꼬임 부분가군은 성분마다의 꼬임 부분가군의 직합이다. Dⁿ 과 자유 가군에는 꼬임 원소가 0 뿐이고, d ≠ 0 이면 D/dD 의 모든 원소가 꼬임 원소이다. 유한생성 가군의 모든 원소가 꼬임 원소이면 영이 아닌 한 스칼라가 가군 전체를 0 으로 보낸다.
requires: [set, subset, function, mathematical-induction, ring, integral-domain, field, ideal, finite-products-in-a-commutative-ring, divisibility-in-integral-domains, module, submodule, generated-submodule, module-homomorphism, kernel-and-image-of-module-homomorphism, quotient-module, first-isomorphism-theorem-for-modules, cyclic-module-and-annihilator, direct-sum-of-modules, free-module, integers-modulo-n, ring-examples]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Intro to Groups 장, Subgroups 절의 Subgroups 소절: 'Torsion Subgroups'(exe-torsion-subgroup), source/main.ptx:3585–3605. Bases, Free Modules, Vector Spaces 장, Generated Modules and Linear Independence 절의 Linear Independence 소절: 'Maximally Linearly Independent'(exe-maximal-linearly-independent), 14691–14761. Finitely Generated Modules over PIDs 장, Classifications 절의 Invariant Factors 소절: 'Classification of Finitely Generated Modules over a PID using Invariant Factors'(thm-ftfgmopidiff) 뒤의 remark, 17429–17433. Qualifying Exams 부록, May 2019 절의 'Problem 5', 27398–27453; January 2021 절의 Section II 'Problem 5', 25818–25930; June 2012 절의 'Problem 5', 31361–31430"
    checked: original
    note: "출처는 가군의 꼬임을 정의 블록으로 두지 않는다. 가환 정역 위의 가군에 대한 연습 'Maximally Linearly Independent' 의 괄호 안에서 'an R-module P is called torsion if for each p ∈ P, there is a r ∈ R such that r ≠ 0 and rp = 0' 이라고 꼬임 가군을 정의하고(14708), 자격시험 부록의 January 2021 절 'Problem 5'(25824)와 June 2012 절 'Problem 5'(31378)도 같은 연습을 내면서 같은 정의를 적으며, 분류 정리 뒤의 remark 에서 M 이 자유 부분가군 R^r 과 'torsion submodule Tor(M) = R/(d_1) ⊕ ⋯ ⊕ R/(d_k)' 로 나뉜다고 말한다(17431). 이 remark 는 Tor(M) 을 원소로 정의하지 않고 분해의 한 성분으로 가리킨다. 자격시험 부록의 'Problem 5' 는 ℤ-가군에 대하여 Tor(M) = {m ∈ M | rm = 0 for some r ∈ ℤ∖{0}} 으로 원소를 모아 정의하고 Tor(M) = {0} 을 torsion-free 라 부른다(27401). 이 항목은 이 정의를 정역 위의 가군으로 넓힌 것이고, 출처의 Tor(M) 기호 대신 M_tor 를 쓴다. (1)은 군의 장의 연습 'Torsion Subgroups' 가 아벨군에서 위수가 유한한 원소 전체가 부분군임을 보이게 하는 것(3591–3592)과 같은 발상이고, 그 연습은 아벨군이 아니면 부분군이 아닐 수 있음도 보이게 한다(3599). 반례 '정역이 아닌 ℤ₆ 위에서는 영이 아닌 스칼라에 죽는 원소들의 합이 그렇지 않을 수 있다' 는 가정이 빠지면 닫힘이 깨진다는 점에서 그 연습의 둘째 물음과 같은 발상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$D$가 [[integral-domain|정역]]이고 $M$이 [[module|가군]]의 뜻에서 $D$-가군이라 하자. 부분가군은 [[submodule|부분가군]]의 뜻이고 제한한 연산으로 $D$-가군으로 본다. 소멸 아이디얼 $\operatorname{Ann}_D$는 [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 것, 몫가군 $M/N$과 $D$-가군 $D/dD$는 [[quotient-module|몫가군]]의 것, $D$-준동형, 동형사상, $\cong$은 [[module-homomorphism|가군 준동형]]의 것이다. 직합 $\bigoplus$와 그 성분은 [[direct-sum-of-modules|가군의 유한 직합]]의 것이고, 자유 가군은 [[free-module|자유 가군과 기저의 보편 성질]]의 것이다.

**꼬임 원소.** $x \in M$이 **꼬임 원소**(torsion element)인 것은 정확히 $dx = 0$인 $d \in D$로서 $d \ne 0$인 것이 있을 때, 곧 $\operatorname{Ann}_D(x) \ne \{0\}$일 때이다. 꼬임 원소 전체의 집합을 $M_{\mathrm{tor}}$로 쓰고 $M$의 **꼬임 부분가군**(torsion submodule)이라 한다.

**꼬임 없는 가군과 꼬임 가군.** $M_{\mathrm{tor}} = \{0\}$이면 $M$을 **꼬임 없는**(torsion-free) 가군이라 하고, $M_{\mathrm{tor}} = M$이면 $M$을 **꼬임 가군**(torsion module)이라 한다. $0$은 늘 꼬임 원소이므로($1 \cdot 0 = 0$), $M$이 꼬임 없는 것은 정확히 영이 아닌 모든 $x \in M$에서 $\operatorname{Ann}_D(x) = \{0\}$일 때이다.

다음이 성립한다.

1. (부분가군) $M_{\mathrm{tor}}$는 $M$의 부분가군이다.
2. (몫) $M/M_{\mathrm{tor}}$는 꼬임 없는 가군이다.
3. (준동형) $M'$이 $D$-가군이고 $\varphi : M \to M'$이 $D$-준동형이라 하자.
   - (i) $\varphi(M_{\mathrm{tor}}) \subseteq M'_{\mathrm{tor}}$이다.
   - (ii) $\varphi$가 단사이면 $x \in M$이 꼬임 원소인 것은 정확히 $\varphi(x)$가 꼬임 원소일 때이다.
   - (iii) $\varphi$가 동형사상이면 $\varphi(M_{\mathrm{tor}}) = M'_{\mathrm{tor}}$이고, $M_{\mathrm{tor}} \cong M'_{\mathrm{tor}}$, $M/M_{\mathrm{tor}} \cong M'/M'_{\mathrm{tor}}$이다. 따라서 $M \cong M'$이면, $M$이 꼬임 없는 것은 정확히 $M'$이 꼬임 없을 때이고, $M$이 꼬임 가군인 것은 정확히 $M'$이 꼬임 가군일 때이다.
4. (부분가군 안에서) $N$이 $M$의 부분가군이면 $D$-가군 $N$의 꼬임 부분가군은 $N \cap M_{\mathrm{tor}}$이다. 특히 꼬임 없는 가군의 부분가군은 꼬임 없는 가군이다.
5. (직합) $n$이 $0$ 이상인 정수이고 $M_1, \dots, M_n$이 $D$-가군의 열이라 하자. 각 $(M_k)_{\mathrm{tor}}$는 $M_k$의 부분가군이므로 [[direct-sum-of-modules|가군의 유한 직합]]의 (7)에 의해 $\bigoplus_{k=1}^{n} (M_k)_{\mathrm{tor}}$는 $\bigoplus_{k=1}^{n} M_k$의 부분가군이다. 이때
   $$
   \Bigl(\bigoplus_{k=1}^{n} M_k\Bigr)_{\mathrm{tor}} = \bigoplus_{k=1}^{n} (M_k)_{\mathrm{tor}}
   $$
   이다. 곧 직합의 원소 $x$가 꼬임 원소인 것은 정확히 모든 성분 $x_k$가 꼬임 원소일 때이다. 따라서 직합이 꼬임 없는 것은 정확히 모든 $M_k$가 꼬임 없을 때이고, 직합이 꼬임 가군인 것은 정확히 모든 $M_k$가 꼬임 가군일 때이다.
6. (예)
   - (i) 영가군은 꼬임 없는 가군이면서 꼬임 가군이다.
   - (ii) $0$ 이상인 정수 $n$에 대하여 $D^n$은 꼬임 없는 가군이다. 특히 [[module|가군]]의 (3)의 (i)로 본 $D$-가군 $D$는 꼬임 없는 가군이다. 자유 $D$-가군은 꼬임 없는 가군이다.
   - (iii) $d \in D$이고 $d \ne 0$이면 $D$-가군 $D/dD$는 꼬임 가군이다. $d$가 가역원이면 $D/dD$는 영가군이다.
   - (iv) $D$가 [[field|체]]이면 모든 $D$-가군은 꼬임 없는 가군이다.
7. (유한생성 꼬임 가군) $n$이 $0$ 이상인 정수이고 $x_1, \dots, x_n$이 $M$을 생성하며, $D$의 원소의 열 $d_1, \dots, d_n$이 모든 $k$에서 $d_k \ne 0$이고 $d_kx_k = 0$을 만족한다고 하자. 그러면 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]] $d_1 \cdots d_n$은 $0$이 아니고 $\operatorname{Ann}_D(M)$에 속한다. 따라서 $M$이 유한생성 꼬임 가군이면 $\operatorname{Ann}_D(M) \ne \{0\}$이다. 거꾸로 $\operatorname{Ann}_D(M) \ne \{0\}$인 $D$-가군 $M$은 꼬임 가군이다.
:::

:::english
Let $D$ be an integral domain and $M$ a $D$-module in the sense of the entry on modules. Submodules are as in the entry on submodules and are regarded as $D$-modules with the restricted operations. The annihilator $\operatorname{Ann}_D$ is that of the entry on cyclic modules and annihilators, quotient modules $M/N$ and the $D$-module $D/dD$ are those of the entry on quotient modules, and $D$-homomorphisms, isomorphisms and $\cong$ are those of the entry on module homomorphisms. Direct sums $\bigoplus$ and their components are those of the entry on finite direct sums of modules, and free modules are those of the entry on free modules.

**Torsion elements.** An element $x \in M$ is a **torsion element** precisely when there is $d \in D$ with $d \ne 0$ and $dx = 0$, that is, when $\operatorname{Ann}_D(x) \ne \{0\}$. The set of all torsion elements is written $M_{\mathrm{tor}}$ and called the **torsion submodule** of $M$.

**Torsion-free modules and torsion modules.** If $M_{\mathrm{tor}} = \{0\}$, $M$ is called **torsion-free**, and if $M_{\mathrm{tor}} = M$, $M$ is called a **torsion module**. Since $0$ is always a torsion element ($1 \cdot 0 = 0$), $M$ is torsion-free precisely when $\operatorname{Ann}_D(x) = \{0\}$ for every nonzero $x \in M$.

The following hold.

1. (Submodule) $M_{\mathrm{tor}}$ is a submodule of $M$.
2. (Quotient) $M/M_{\mathrm{tor}}$ is torsion-free.
3. (Homomorphisms) Let $M'$ be a $D$-module and $\varphi : M \to M'$ a $D$-homomorphism.
   - (i) $\varphi(M_{\mathrm{tor}}) \subseteq M'_{\mathrm{tor}}$.
   - (ii) If $\varphi$ is injective, then $x \in M$ is a torsion element precisely when $\varphi(x)$ is a torsion element.
   - (iii) If $\varphi$ is an isomorphism, then $\varphi(M_{\mathrm{tor}}) = M'_{\mathrm{tor}}$, $M_{\mathrm{tor}} \cong M'_{\mathrm{tor}}$ and $M/M_{\mathrm{tor}} \cong M'/M'_{\mathrm{tor}}$. Hence if $M \cong M'$, then $M$ is torsion-free precisely when $M'$ is, and $M$ is a torsion module precisely when $M'$ is.
4. (Inside a submodule) If $N$ is a submodule of $M$, the torsion submodule of the $D$-module $N$ is $N \cap M_{\mathrm{tor}}$. In particular, a submodule of a torsion-free module is torsion-free.
5. (Direct sums) Let $n$ be an integer $\ge 0$ and $M_1, \dots, M_n$ a sequence of $D$-modules. Each $(M_k)_{\mathrm{tor}}$ is a submodule of $M_k$, so by (7) of the entry on finite direct sums, $\bigoplus_{k=1}^{n} (M_k)_{\mathrm{tor}}$ is a submodule of $\bigoplus_{k=1}^{n} M_k$. Then
   $$
   \Bigl(\bigoplus_{k=1}^{n} M_k\Bigr)_{\mathrm{tor}} = \bigoplus_{k=1}^{n} (M_k)_{\mathrm{tor}}.
   $$
   That is, an element $x$ of the direct sum is a torsion element precisely when every component $x_k$ is. Hence the direct sum is torsion-free precisely when every $M_k$ is torsion-free, and it is a torsion module precisely when every $M_k$ is a torsion module.
6. (Examples)
   - (i) The zero module is both torsion-free and a torsion module.
   - (ii) For every integer $n \ge 0$, $D^n$ is torsion-free. In particular the $D$-module $D$ (as in (3)(i) of the entry on modules) is torsion-free. Every free $D$-module is torsion-free.
   - (iii) If $d \in D$ and $d \ne 0$, the $D$-module $D/dD$ is a torsion module. If $d$ is a unit, $D/dD$ is the zero module.
   - (iv) If $D$ is a field, every $D$-module is torsion-free.
7. (Finitely generated torsion modules) Let $n$ be an integer $\ge 0$, let $x_1, \dots, x_n$ generate $M$, and let a sequence $d_1, \dots, d_n$ in $D$ satisfy $d_k \ne 0$ and $d_kx_k = 0$ for every $k$. Then the finite product $d_1 \cdots d_n$ is nonzero and belongs to $\operatorname{Ann}_D(M)$. Hence if $M$ is a finitely generated torsion module, then $\operatorname{Ann}_D(M) \ne \{0\}$. Conversely, a $D$-module $M$ with $\operatorname{Ann}_D(M) \ne \{0\}$ is a torsion module.
:::

## 직관

벡터공간에서는 영이 아닌 스칼라로 나눌 수 있으므로 $cx = 0$이고 $c \ne 0$이면 $x = 0$입니다. 가군에서는 이것이 깨질 수 있습니다. 아벨군을 $\mathbb{Z}$-가군으로 보면 위수가 유한한 원소, 예컨대 $\mathbb{Z}/6\mathbb{Z}$의 $2 + 6\mathbb{Z}$는 $3$을 곱하면 $0$이 됩니다. 이렇게 영이 아닌 스칼라에 "죽는" 원소가 꼬임 원소이고, 그런 원소를 모은 것이 꼬임 부분가군입니다.

꼬임 원소 둘의 합이 다시 꼬임 원소라는 것은 두 원소를 죽이는 스칼라 $d$, $d'$을 곱한 $dd'$이 둘을 함께 죽이기 때문입니다. 여기서 $dd' \ne 0$이어야 하므로 $D$가 정역이라는 가정이 쓰입니다. 정역이 아닌 환에서는 이 단계가 깨집니다(아래 반례). 꼬임 원소를 모두 $0$으로 만든 몫 $M/M_{\mathrm{tor}}$에는 영이 아닌 꼬임 원소가 남지 않습니다. 어떤 잉여류가 $d$에 죽으면 대표 $x$의 $d$배가 꼬임 원소이고, 그것을 죽이는 $d'$과 $d$의 곱이 다시 $x$를 죽이기 때문입니다.

## 증명

:::proof
아래에서 쓰는 사실 하나를 먼저 보이자. $D$는 정역이므로, $d, d' \in D$가 둘 다 $0$이 아니면 [[integral-domain|정역]]의 정의에 의해 $dd' \ne 0$이다.

**(1)의 증명.** $1 \ne 0$이고 $1 \cdot 0_M = 0_M$이므로 $0_M \in M_{\mathrm{tor}}$이다. $x, y \in M_{\mathrm{tor}}$이고 $r \in D$라 하자. $d \ne 0$, $dx = 0$이고 $d' \ne 0$, $d'y = 0$인 $d, d' \in D$를 잡으면 $dd' \ne 0$이고
$$
\begin{aligned}
(dd')(rx + y) &= r\,d'(dx) + d(d'y) \\
&= 0
\end{aligned}
$$
이다. 가운데 등식은 [[module|가군]]의 조건과 (1)의 (v)에서 스칼라를 옮긴 것이다. 그래서 $rx + y \in M_{\mathrm{tor}}$이고, [[submodule|부분가군]]의 (1)에 의해 $M_{\mathrm{tor}}$는 부분가군이다.

**(2)의 증명.** $T = M_{\mathrm{tor}}$로 두자. $x + T \in M/T$와 $d \ne 0$이 $d(x + T) = T$를 만족한다고 하자. [[quotient-module|몫가군]]의 정의와 (2)에 의해 $dx + T = T$이므로 $dx \in T$이다. $d' \ne 0$이고 $d'(dx) = 0$인 $d'$을 잡으면 $(d'd)x = 0$이고 $d'd \ne 0$이므로 $x \in T$이고, 몫가군의 (2)에 의해 $x + T = T$는 $M/T$의 영원이다. 따라서 $M/T$의 꼬임 원소는 영원뿐이다.

**(3)의 증명.** (i) $x \in M_{\mathrm{tor}}$이고 $d \ne 0$, $dx = 0$이면 [[module-homomorphism|가군 준동형]]의 (1)에 의해 $d\varphi(x) = \varphi(dx) = \varphi(0) = 0$이므로 $\varphi(x) \in M'_{\mathrm{tor}}$이다.

(ii) $\varphi(x)$가 꼬임 원소이고 $d \ne 0$, $d\varphi(x) = 0$이라 하자. $\varphi(dx) = d\varphi(x) = 0 = \varphi(0)$이고 $\varphi$가 단사이므로 $dx = 0$이다. 그래서 $x$는 꼬임 원소이다. 반대 방향은 (i)이다.

(iii) (i)에 의해 $\varphi(M_{\mathrm{tor}}) \subseteq M'_{\mathrm{tor}}$이다. $y \in M'_{\mathrm{tor}}$이면 $\varphi$가 전사이므로 $y = \varphi(x)$인 $x$가 있고, (ii)에 의해 $x \in M_{\mathrm{tor}}$이다. 그래서 $\varphi(M_{\mathrm{tor}}) = M'_{\mathrm{tor}}$이다. [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (6)의 (ii)에 의해 $M_{\mathrm{tor}} \cong M'_{\mathrm{tor}}$이고, [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (4)의 (ii)에 의해 $M/M_{\mathrm{tor}} \cong M'/M'_{\mathrm{tor}}$이다. $M \cong M'$이면 동형사상 $\varphi$가 있고, $M_{\mathrm{tor}} = \{0\}$이면 $M'_{\mathrm{tor}} = \varphi(\{0\}) = \{0\}$이며, $M_{\mathrm{tor}} = M$이면 $M'_{\mathrm{tor}} = \varphi(M) = M'$이다. 가군 준동형의 (4)의 (i)에 의해 $\varphi^{-1}$도 동형사상이므로 거꾸로도 같다.

**(4)의 증명.** $N$의 연산은 $M$의 연산을 제한한 것이므로, $x \in N$과 $d \in D$에서 $N$에서 계산한 $dx$는 $M$에서 계산한 것과 같고, $N$의 영원은 $0_M$이다([[submodule|부분가군]]의 (2)). 그래서 $x \in N$이 $N$의 꼬임 원소인 것은 정확히 $M$의 꼬임 원소일 때이다. $M_{\mathrm{tor}} = \{0\}$이면 $N \cap M_{\mathrm{tor}} = \{0\}$이다.

**(5)의 증명.** 먼저 다음을 $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보이자: $D$의 원소의 열 $d_1, \dots, d_n$이 모두 $0$이 아니면, $c = d_1 \cdots d_n$은 $0$이 아니고, $1 \le k \le n$인 모든 $k$에서 $c = d_k c_k$인 $c_k \in D$가 있다. $n = 0$이면 $c$는 빈 곱 $1$이고 $k$가 없다. $n$에서 성립하고 열의 길이가 $n + 1$이라 하자. [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (2)에 의해 $c = c'd_{n+1}$이고 $c' = d_1 \cdots d_n$이다. 귀납 가정에 의해 $c' \ne 0$이므로 $c \ne 0$이다. $k = n + 1$이면 $c_k = c'$으로 두고, $k \le n$이면 귀납 가정의 $c' = d_kc'_k$로 $c = d_k(c'_kd_{n+1})$이다.

$x \in \bigoplus_{k=1}^{n} M_k$라 하자. [[direct-sum-of-modules|가군의 유한 직합]]의 (11)에 의해 $dx = 0$인 것은 정확히 모든 $k$에서 $dx_k = 0$일 때이다. 따라서 $x$가 꼬임 원소이면, 그 $d \ne 0$이 모든 $x_k$를 죽이므로 모든 $x_k$가 꼬임 원소이다. 거꾸로 모든 $x_k$가 꼬임 원소이면, 각 $k$에서 $d_k \ne 0$이고 $d_kx_k = 0$인 $d_k$를 잡아 앞 문단의 $c$를 만든다. $c \ne 0$이고 $cx_k = c_k(d_kx_k) = 0$이므로 $cx = 0$이고 $x$는 꼬임 원소이다. 가군의 유한 직합의 (7)에 의해 $\bigoplus_{k=1}^{n} (M_k)_{\mathrm{tor}}$의 원소는 정확히 모든 성분이 꼬임 원소인 원소이므로 두 집합은 같다.

직합이 꼬임 없는 것은 정확히 모든 성분이 꼬임 원소인 원소가 $0$뿐일 때이다. 어떤 $M_l$에 영이 아닌 꼬임 원소 $y$가 있으면 $\iota_l(y)$는 영이 아닌 꼬임 원소이고(가군의 유한 직합의 (4)에 의해 $\iota_l$은 단사), 모든 $M_k$가 꼬임 없으면 모든 성분이 $0$이다. 꼬임 가군에 대해서도 같다. 어떤 $M_l$에 꼬임 원소가 아닌 $y$가 있으면 $\iota_l(y)$의 $l$번째 성분이 $y$이므로 $\iota_l(y)$는 꼬임 원소가 아니다.

**(6)의 증명.** (i) 영가군의 원소는 $0$ 하나이고 그것은 꼬임 원소이다.

(ii) $n = 0$이면 $D^0$은 영가군이다. $n \ge 1$이고 $x \in D^n$, $d \ne 0$, $dx = 0$이면 가군의 유한 직합의 (1)과 (3)에 의해 모든 $i$에서 $dx_i = 0$이고, $D$가 정역이므로 $x_i = 0$이다. 그래서 $x = 0$이다. $D = D^1$은 아니지만 같은 논법이 $D$-가군 $D$에서도 그대로 된다($dx = 0$, $d \ne 0$이면 $x = 0$). 자유 가군 $M$은 [[free-module|자유 가군과 기저의 보편 성질]]의 (1)에 의해 어떤 $n$에서 $D^n \cong M$이므로 (3)의 (iii)에 의해 꼬임 없다.

(iii) $a \in D$이면 $da \in dD$이므로 몫가군의 정의와 (2)에 의해 $d(a + dD) = da + dD = dD$는 영원이다. $d \ne 0$이므로 모든 원소가 꼬임 원소이다. $d$가 가역원이면 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (3)에 의해 $dD = D$이고, 몫가군의 (6)의 (iii)에 의해 $D/D$는 영가군이다.

(iv) $d \ne 0$이면 $d$는 가역원이고, $dx = 0$이면 가군의 (1)의 (i)에 의해 $x = (d^{-1}d)x = d^{-1}(dx) = d^{-1}0 = 0$이다.

**(7)의 증명.** (5)의 증명 첫 문단에 의해 $c = d_1 \cdots d_n \ne 0$이고 모든 $k$에서 $c = d_kc_k$이다. 그래서 $cx_k = c_k(d_kx_k) = 0$이고, [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 (2)에 의해 $c \in \operatorname{Ann}_D(M)$이다. $M$이 유한생성 꼬임 가군이면 $M$을 생성하는 열 $x_1, \dots, x_n$이 있고([[generated-submodule|생성한 부분가군과 유한생성 가군]]의 (4)의 (i)), 각 $x_k$가 꼬임 원소이므로 위의 조건을 만족하는 $d_1, \dots, d_n$이 있다. 거꾸로 $c \in \operatorname{Ann}_D(M)$이고 $c \ne 0$이면 모든 $x \in M$에서 $cx = 0$이므로 모든 원소가 꼬임 원소이다.
:::

## 예시와 반례

:::example[ℤ-가군 ℤ ⊕ ℤ/6ℤ의 꼬임 부분가군]
$M = \mathbb{Z} \oplus \mathbb{Z}/6\mathbb{Z}$를 $\mathbb{Z}$-가군으로 봅시다. (5)와 (6)의 (ii), (iii)에 의해
$$
M_{\mathrm{tor}} = \{0\} \oplus \mathbb{Z}/6\mathbb{Z}
$$
이고, 이것은 첫째 성분이 $0$인 원소 $(0, a + 6\mathbb{Z})$ 전체입니다. 예를 들어 $(3, 2 + 6\mathbb{Z})$는 꼬임 원소가 아닙니다. 첫째 성분 $3$에 영이 아닌 정수 $k$를 곱한 $3k$는 $0$이 아니기 때문입니다. 반면 $(0, 2 + 6\mathbb{Z})$는 $3$을 곱하면 $(0, 6 + 6\mathbb{Z}) = 0$입니다. 몫 $M/M_{\mathrm{tor}}$에서는 $(x, y) + M_{\mathrm{tor}}$가 첫째 성분 $x$로만 정해지고, (2)대로 영이 아닌 꼬임 원소가 없습니다.
:::

:::counterexample[정역이 아닌 ℤ₆ 위에서는 영이 아닌 스칼라에 죽는 원소들의 합이 그렇지 않을 수 있다]
꼬임 원소는 정역 위에서만 정의했습니다. 그 까닭을 봅시다. [[ring-examples|환의 예]]의 (3)의 $\mathbb{Z}_6$은 정역이 아닙니다([[integral-domain|정역]]의 (3)). $\mathbb{Z}_6$ 자신을 $\mathbb{Z}_6$-가군으로 보고, 영이 아닌 스칼라를 곱해 $[0]$이 되는 원소를 모은 집합 $T$를 생각합시다. $[3][2] = [0]$이므로 $[2] \in T$이고, $[2][3] = [0]$이므로 $[3] \in T$입니다. 그런데 $[2] + [3] = [5]$이고, $[5][5] = [25] = [1]$이므로 $c[5] = [0]$이면 $c = c[5][5] = [0][5] = [0]$입니다. 그래서 $[5] \notin T$이고 $T$는 덧셈에 닫혀 있지 않습니다. (1)의 증명에서 두 원소를 함께 죽이는 $dd'$을 만들 때, 여기서는 $[3][2] = [0]$이 되어 그 곱이 $0$이 됩니다.
:::

## 확인 질문

:::check[ℤ-가군 ℤ/0ℤ는 꼬임 가군인가?]
아닙니다. $0\mathbb{Z} = \{0\}$이므로 [[quotient-module|몫가군]]의 (5)에 의해 $\mathbb{Z}/0\mathbb{Z}$는 $\mathbb{Z}$와 동형이고, (6)의 (ii)와 (3)의 (iii)에 의해 꼬임 없는 가군입니다. 영이 아닌 원소가 있으므로 꼬임 가군이 아닙니다. (6)의 (iii)은 $d \ne 0$을 요구합니다.
:::

:::check[D가 체이면 D-가군의 꼬임 부분가군은 무엇인가?]
(6)의 (iv)에 의해 언제나 $\{0\}$입니다. 영이 아닌 스칼라는 모두 가역원이므로, 그것을 곱해 $0$이 된 원소에 역원을 곱하면 원소 자신이 $0$입니다. 그래서 체 위의 가군에서 꼬임 가군인 것은 영가군뿐입니다.
:::
