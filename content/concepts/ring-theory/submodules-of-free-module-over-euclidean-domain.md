---
title: 유클리드 정역 위 자유 가군의 부분가군
title_en: Submodules of Free Modules over a Euclidean Domain
aliases: [자유 가군의 부분가군은 자유, Dⁿ의 부분가군, 유한생성 가군의 부분가군, submodule of a free module over a PID, submodules of D^n are free, submodules of finitely generated modules are finitely generated]
kind: theorem
field: ring-theory
msc: ["13C10", "13F10"]
level: undergrad
summary: 유클리드 정역 D 위에서 길이 n 인 기저를 갖는 가군의 모든 부분가군은 길이 n 이하인 기저를 갖는 자유 가군이다. 특히 Dⁿ 의 부분가군은 자유 가군이고 n 개 이하의 원소로 생성되며, 길이 m 인 열로 생성되는 D-가군의 모든 부분가군은 길이 m 이하인 열로 생성된다. 증명은 기저의 마지막 좌표로 보낸 상이 주 아이디얼이라는 것을 써서 기저의 길이에 대한 귀납으로 한다.
requires: [function, mathematical-induction, integral-domain, ideal, polynomial-ring, euclidean-domain, euclidean-domain-is-a-pid, euclidean-domain-examples, module, submodule, generated-submodule, module-homomorphism, kernel-and-image-of-module-homomorphism, direct-sum-of-modules, internal-direct-sum-of-submodules, independence-and-basis-of-modules, free-module, rank-of-free-module-over-a-domain, finitely-generated-module-is-quotient-of-free]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Finitely Generated Modules over PIDs 장, Finitely Presented Modules 절의 When Modules are Finitely Presented: Noetherian Rings 소절: 머리말 remark, source/main.ptx:16797–16821; 'Noetherian Rings'(lem-noetherian-rings), 16823–16875; 'Finitely Generated Modules in Noetherian Rings'(thm-submodules-of-fg-modules-are-fg-when-noetherian), 16877–16909; 그 뒤 remark, 16915–16920. Bases, Free Modules, Vector Spaces 장: 'Bases of ideals in commutative rings'(prop-bases-of-ideals-in-commutative-rings), 15219–15241"
    checked: original
    note: "출처 'Finitely Generated Modules in Noetherian Rings' 는 뇌터 가환환 위에서 유한생성 가군의 부분가군이 유한생성이라고 진술하고(16880), 증명에서는 'R^n 의 부분가군은 유한생성' 이라는 특수한 경우만 n 에 대한 귀납으로 보인다(16886). 귀납 단계는 마지막 성분으로의 사영 π 를 잡아 ker(π) ∩ M 과 π(M) 이 유한생성이라는 것에서 'homework problem' 으로 M 이 유한생성이라고 결론짓고(16890–16902), 일반 경우는 증명 끝 문단에 '%' 로 시작하는 문장들로 q⁻¹(N) 을 쓰는 길을 스케치한다(16906). 출처는 ker(π) 를 'may be identified with R^{n−1}' 이라고 적으며(16896), 같은 문장에서 사영을 π_n 이라고도 부른다. 이 항목은 그 귀납의 뼈대(마지막 좌표, 핵과의 교집합, 상의 아이디얼)를 따르되, 상이 주 아이디얼이라는 것으로 원소 x 하나를 잡아 N 을 N ∩ W_{k−1} 과 Dx 의 내부 직합으로 쓰고 기저를 이어 붙여 '자유이고 기저의 길이가 n 이하' 까지 얻는다. 출처의 결론은 유한생성까지이다. 검색어 'free', 'basis', 'submodule of R', 'is free' 로 원문 전체를 찾아보았고, '주 아이디얼 정역(또는 유클리드 정역) 위 자유 가군의 부분가군은 자유' 를 진술하는 블록은 찾지 못했다. 기저가 있는 일반 가군 M 과 그 부분가군 W_k = span(b_1, …, b_k) 의 사슬로 귀납하는 꼴과 (4)의 '길이 m 이하' 는 이 항목이 붙였다. (4)의 증명은 출처 16906 의 스케치와 같은 길이다. 출처 'Noetherian Rings' 는 오름 사슬 조건과 '모든 아이디얼이 유한생성' 의 동치를 보이며, 그 증명의 둘째 방향은 원소를 거듭 골라 사슬을 만들고(16866–16872), 16867 에서 J 대신 I 라고 적는다. 이 항목은 그 보조정리를 쓰지 않는다. 출처 'Bases of ideals in commutative rings' (1)은 영이 아닌 아이디얼이 자유인 것이 영인자가 아닌 a 로 I = R·a 일 때라고 하고(15225–15227) — 정역에서는 (3)의 '길이 1 인 열 c 가 기저' 와 같은 내용이다 —, (2)는 F[x, y] 의 아이디얼 R·{x, y} 가 자유가 아님을 보이라고 한다 — 반례 'ℤ[X]의 아이디얼 2ℤ[X] + Xℤ[X]는 자유 가군이 아니다' 와 'ℤ₆-가군 ℤ₆의 부분가군 {[0], [2], [4]}는 자유 가군이 아니다' 가 같은 발상이다."
  - ref: stacks-project-algebra
    loc: "More Noetherian rings 절(태그 00IJ), Lemma 00IK 와 그 증명, algebra.tex:12153–12184"
    checked: original
    note: "Lemma 00IK 는 뇌터 환 위에서 유한 가군의 부분가군이 유한이라고 진술하고, 생성원의 개수에 대한 귀납과 짧은 완전열로 증명한다. (4)와 같은 내용을 더 넓은 환에서 진술한 것이다. 생성원 개수의 어림은 증명 안의 '생성원의 개수는 N′ 과 N″ 의 생성원 개수의 합 이하' 라는 문장에만 있다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$D$가 [[euclidean-domain|유클리드 정역]]이라 하자. $D$-가군은 [[module|가군]], 부분가군은 [[submodule|부분가군]], $\operatorname{span}_D$, 열이 생성한다는 것, $Dx$, 유한생성 가군은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이다. 일차독립, 기저, 좌표벡터 $[x]_{\mathcal{B}}$는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것이고, 자유 가군은 [[free-module|자유 가군과 기저의 보편 성질]]의 것, 자유 계수는 [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 것이다. $D^n$($n = 0$이면 $D^0$)은 [[direct-sum-of-modules|가군의 유한 직합]]의 (3)으로 본 $D$-가군이다. 부분가군은 부분가군의 (2)로 $D$-가군으로 본다.

다음이 성립한다.

1. (기저가 있는 가군의 부분가군) $n$이 $0$ 이상인 정수이고 $M$이 길이 $n$인 기저를 갖는 $D$-가군이며 $N$이 $M$의 부분가군이면, $N$에는 길이가 $n$ 이하인 기저가 있다. 따라서 $N$은 자유 가군이고 유한생성 가군이며, $N$의 모든 기저의 길이와 $N$의 자유 계수는 $n$ 이하이다.
2. ($D^n$) $n$이 $0$ 이상인 정수이면 $D^n$의 모든 부분가군은 길이가 $n$ 이하인 기저를 갖는 자유 가군이다. 특히 $D^n$의 모든 부분가군은 길이가 $n$ 이하인 열로 생성된다.
3. (작은 경우) 영가군의 부분가군은 영가군뿐이고, 그 기저는 길이 $0$인 열이다. 가군의 (3)의 (i)로 본 $D$-가군 $D$의 부분가군, 곧 $D$의 [[ideal|아이디얼]] $I$에 대하여, $I = \{0\}$이면 길이 $0$인 열이 $I$의 기저이고, $I \ne \{0\}$이면 $I = cD$인 모든 $c \in D$에서 길이 $1$인 열 $c$가 $I$의 기저이다. 그런 $c$는 [[euclidean-domain-is-a-pid|유클리드 정역은 주 아이디얼 정역]]의 (3)에 의해 있다.
4. (유한생성 가군의 부분가군) $m$이 $0$ 이상인 정수이고 $M$이 길이 $m$인 열로 생성되는 $D$-가군이면, $M$의 모든 부분가군은 길이가 $m$ 이하인 열로 생성된다. 특히 유한생성 $D$-가군의 부분가군은 유한생성 가군이다.
:::

:::english
Let $D$ be a Euclidean domain. $D$-modules, submodules, $\operatorname{span}_D$, generating sequences, $Dx$, and finitely generated modules are as in the entries on modules, submodules, and generated submodules. Linear independence, bases, and coordinate vectors $[x]_{\mathcal{B}}$ are as in the entry on independence and bases of modules; free modules are as in the entry on free modules, and the rank is as in the entry on the rank of free modules over a domain. $D^n$ ($D^0$ if $n = 0$) is the $D$-module of (3) of the entry on finite direct sums of modules. Submodules are regarded as $D$-modules by (2) of the entry on submodules.

Then:

1. (Submodules of a module with a basis) If $n$ is an integer $\ge 0$, $M$ is a $D$-module with a basis of length $n$, and $N$ is a submodule of $M$, then $N$ has a basis of length at most $n$. Hence $N$ is a free module and finitely generated, and every basis of $N$, as well as the rank of $N$, has length at most $n$.
2. ($D^n$) If $n$ is an integer $\ge 0$, every submodule of $D^n$ is a free module with a basis of length at most $n$. In particular every submodule of $D^n$ is generated by a sequence of length at most $n$.
3. (Small cases) The only submodule of the zero module is the zero module, and its basis is the sequence of length $0$. For a submodule of the $D$-module $D$ of (3)(i) of the entry on modules, that is, an ideal $I$ of $D$: if $I = \{0\}$ the sequence of length $0$ is a basis of $I$, and if $I \ne \{0\}$ then for every $c \in D$ with $I = cD$ the sequence $c$ of length $1$ is a basis of $I$. Such a $c$ exists by (3) of the entry stating that a Euclidean domain is a principal ideal domain.
4. (Submodules of finitely generated modules) If $m$ is an integer $\ge 0$ and $M$ is a $D$-module generated by a sequence of length $m$, then every submodule of $M$ is generated by a sequence of length at most $m$. In particular a submodule of a finitely generated $D$-module is finitely generated.
:::

## 직관

$\mathbb{Z}^2$의 부분가군, 곧 덧셈과 정수배에 닫힌 부분집합을 아무렇게나 잡아도, 그것은 많아야 두 원소로 이루어진 기저를 가집니다. 벡터공간에서 부분공간의 차원이 전체의 차원을 넘지 않는 것과 닮았지만, 여기서는 스칼라를 나눌 수 없으므로 같은 증명이 통하지 않습니다. 대신 좌표를 하나씩 떼어 냅니다.

$N$의 원소들의 마지막 좌표를 모으면 $D$의 아이디얼이 되고, 유클리드 정역에서는 이것이 원소 하나 $c$로 생성됩니다. $c = 0$이면 $N$은 마지막 좌표가 모두 $0$인 곳, 곧 한 차원 낮은 곳에 들어 있습니다. $c \ne 0$이면 마지막 좌표가 $c$인 $N$의 원소 $x$를 하나 잡습니다. $N$의 원소 $y$의 마지막 좌표는 $c$의 배수 $dc$이므로, $y - dx$는 마지막 좌표가 $0$이어서 한 차원 낮은 곳에 들어가고, 그 부분에서 귀납 가정으로 기저를 얻은 뒤 $x$를 하나 더 붙이면 $N$의 기저가 됩니다. 증명이 유클리드 정역에 관해 쓰는 것은 모든 아이디얼이 주 아이디얼이라는 것과 정역이라는 것뿐입니다.

아이디얼이 주 아이디얼이 아니면 이 단계에서 막히고, 실제로 결론도 깨집니다. $\mathbb{Z}[X]$의 아이디얼 $2\mathbb{Z}[X] + X\mathbb{Z}[X]$는 $\mathbb{Z}[X]$-가군 $\mathbb{Z}[X]$의 부분가군이지만 기저가 없습니다. 정역이 아니어도 깨집니다(아래 반례).

## 증명

:::proof
**(1)의 증명.** $\mathcal{B} = b_1, \dots, b_n$을 $M$의 기저라 하고, $0 \le k \le n$인 정수 $k$마다
$$
W_k = \operatorname{span}_D(b_1, \dots, b_k)
$$
로 두자. 생성한 부분가군과 유한생성 가군의 (1)에 의해 $W_k$는 $M$의 부분가군이고, (2)의 (i)에 의해 $W_0 = \{0\}$이며, $\mathcal{B}$가 $M$을 생성하므로 $W_n = M$이다. 또 $j \le k$이면 $W_j \subseteq W_k$이다.

먼저 좌표에 관한 사실 하나를 보이자. $1 \le k \le n$이고 $x \in W_k$이면 $x = \sum_{j=1}^{k} r_j b_j$인 $r_1, \dots, r_k$가 있고, $r_{k+1} = \cdots = r_n = 0$으로 두면 $x = \sum_{j=1}^{n} r_j b_j$이므로 가군의 일차독립과 기저의 (3)에 의해 $[x]_{\mathcal{B}} = (r_1, \dots, r_n)$이다. 따라서

- (가) $x \in W_k$이면 $[x]_{\mathcal{B}}$의 $k$번째보다 뒤의 성분은 모두 $0$이다.
- (나) $x \in W_k$이고 $[x]_{\mathcal{B}}$의 $k$번째 성분이 $0$이면 $x = \sum_{j=1}^{k-1} r_j b_j \in W_{k-1}$이다.

$1 \le k \le n$이면 $\pi_k : M \to D$를 각 $x$를 $[x]_{\mathcal{B}}$의 $k$번째 성분으로 보내는 함수, 곧 $\pi_k = \operatorname{pr}_k \circ C_{\mathcal{B}}^{-1}$이라 하자. 가군의 유한 직합의 (3), (4)에 의해 $\operatorname{pr}_k : D^n \to D$는 $D$-준동형이고, 가군의 일차독립과 기저의 (3)과 [[module-homomorphism|가군 준동형]]의 (4)의 (i), (3)에 의해 $C_{\mathcal{B}}^{-1}$과 $\pi_k$도 $D$-준동형이다.

시작점이 $0$인 [[mathematical-induction|수학적 귀납법]]으로, $0$ 이상인 모든 정수 $k$에 대하여 다음 명제 $S_k$를 보인다.

> $S_k$: $k \le n$이면, $W_k$에 포함되는 $M$의 모든 부분가군은 길이가 $k$ 이하인 기저를 갖는다.

$S_0$: $W_0 = \{0\}$에 포함되는 부분가군은 $\{0\}$뿐이고, 가군의 일차독립과 기저의 (4)의 (i)에 의해 길이 $0$인 열이 그 기저이다.

$k \ge 1$이고 $S_{k-1}$이 참이라 하자. $k \le n$이고 $N$이 $W_k$에 포함되는 $M$의 부분가군이라 하자. [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (2)에 의해 $\pi_k(N)$은 $D$-가군 $D$의 부분가군이고, 부분가군의 (6)에 의해 $D$의 아이디얼이다. 유클리드 정역은 주 아이디얼 정역의 (3)에 의해 $\pi_k(N) = cD$인 $c \in D$가 있다.

$c = 0$이면 $\pi_k(N) = \{0\}$이다. $N$의 원소 $x$는 $W_k$에 속하고 $[x]_{\mathcal{B}}$의 $k$번째 성분이 $0$이므로 (나)에 의해 $x \in W_{k-1}$이다. 따라서 $N \subseteq W_{k-1}$이고, $S_{k-1}$에 의해 $N$에는 길이가 $k - 1$ 이하인 기저가 있다.

$c \ne 0$이라 하자. $c \in cD = \pi_k(N)$이므로 $\pi_k(x) = c$인 $x \in N$이 있다. $N' = N \cap W_{k-1}$로 두면 가군 준동형의 핵과 상의 (5)에 의해 $N'$은 $M$의 부분가군이고 $W_{k-1}$에 포함되므로, $S_{k-1}$에 의해 $N'$에는 길이 $q \le k - 1$인 기저 $y_1, \dots, y_q$가 있다. 또 $Dx$는 $x$를 품는 가장 작은 부분가군(생성한 부분가군과 유한생성 가군의 (2)의 (ii))이므로 $Dx \subseteq N$이다. 부분가군의 (5)에 의해 $N'$과 $Dx$는 ($D$-가군으로 본) $N$의 부분가군이다.

- $N' + Dx = N$: $y \in N$이면 $\pi_k(y) \in cD$이므로 $\pi_k(y) = cd$인 $d \in D$가 있다. $y - dx \in N$이고, $\pi_k(y - dx) = cd - dc = 0$이다. $y - dx \in W_k$이므로 (나)에 의해 $y - dx \in W_{k-1}$이고, 따라서 $y - dx \in N'$이며 $y = (y - dx) + dx \in N' + Dx$이다. 거꾸로 $N' + Dx \subseteq N$은 $N$이 덧셈에 닫혀 있기 때문이다.
- $N' \cap Dx = \{0\}$: $z = ax$가 $N'$에 속하면 $z \in W_{k-1}$이므로 (가)를 $k - 1$에 쓰면 $\pi_k(z) = 0$이고, $\pi_k(z) = a\pi_k(x) = ac$이다. $D$는 [[integral-domain|정역]]이고 $c \ne 0$이므로 $a = 0$, 곧 $z = 0$이다.

[[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (3)에 의해 $N$은 $N'$, $Dx$의 내부 직합이다. 길이 $1$인 열 $x$는 $Dx$를 생성하고, $ax = 0$이면 위의 둘째 항목과 같은 셈으로 $ac = 0$, 곧 $a = 0$이므로 일차독립이다. 가군의 일차독립과 기저의 (7)에 의해 $x$는 $Dx$의 기저이다. 가군의 일차독립과 기저의 (8)의 (ii)를 가군 $N$과 그 부분가군 $N'$, $Dx$에 쓰면, 두 열을 이어 붙인 열 $y_1, \dots, y_q, x$는 $N$의 기저이고 그 길이 $q + 1$은 $k$ 이하이다. 따라서 $S_k$가 참이다.

$W_n = M$이므로 $S_n$에 의해 $N$에는 길이가 $n$ 이하인 기저가 있다. 그래서 $N$은 자유 가군이고, 그 기저가 $N$을 생성하므로 유한생성 가군이다. $N$의 기저는 가군의 일차독립과 기저의 (7)에 의해 $M$에서도 일차독립이므로, 정역 위 자유 가군의 자유 계수의 (2)의 (i)에 의해 그 길이는 $n$ 이하이다. 자유 계수는 기저의 길이이다(같은 항목의 (3)).

**(2)의 증명.** 가군의 일차독립과 기저의 (5)에 의해 $D^n$에는 길이 $n$인 기저가 있으므로 (1)에서 나온다. 기저는 그 부분가군을 생성한다.

**(3)의 증명.** 영가군의 부분집합 가운데 부분가군은 영원을 품으므로 $\{0\}$뿐이고, 가군의 일차독립과 기저의 (4)의 (i)에 의해 길이 $0$인 열이 그 기저이다. 이것은 $I = \{0\}$인 경우에도 같다. $I \ne \{0\}$이고 $I = cD$이면 $c \ne 0$이다. 생성한 부분가군과 유한생성 가군의 (5)의 (i)에 의해 $Dc = cD = I$이므로 길이 $1$인 열 $c$는 $I$를 생성하고, $ac = 0$이면 $D$가 정역이고 $c \ne 0$이므로 $a = 0$이어서 일차독립이다. 가군의 일차독립과 기저의 (7)에 의해 $c$는 $I$의 기저이다.

**(4)의 증명.** $x_1, \dots, x_m$이 $M$을 생성하는 열이고 $\varphi : D^m \to M$이 그 일차결합 사상이라 하자. [[finitely-generated-module-is-quotient-of-free|유한생성 가군은 자유 가군의 몫]]의 (1)에 의해 $\varphi$는 전사인 $D$-준동형이다. $P$가 $M$의 부분가군이면 가군 준동형의 핵과 상의 (2)에 의해 $Q = \varphi^{-1}(P)$는 $D^m$의 부분가군이고, (2)에 의해 $Q$를 생성하는 길이 $q \le m$인 열 $z_1, \dots, z_q$가 있다. $\varphi$가 전사이므로 $P$의 모든 원소 $p$는 어떤 $r \in D^m$에서 $p = \varphi(r)$이고, 이 $r$은 $Q$에 속한다. 따라서 각 $r \in Q$를 $\varphi(r)$로 보내는 함수 $Q \to P$는 가군 준동형의 (5)의 (i), (ii)에 의해 $D$-준동형이고 전사이며, 가군의 일차독립과 기저의 (6)의 (iii)에 의해 $\varphi(z_1), \dots, \varphi(z_q)$는 $P$를 생성한다. 길이 $q$는 $m$ 이하이다.
:::

## 예시와 반례

:::example[ℤ²의 부분가군 {(a, b) : a − 2b가 4의 배수}의 기저]
$D = \mathbb{Z}$, $M = \mathbb{Z}^2$, $\mathcal{B} = e_1, e_2$로 두고 $N = \{(a, b) \in \mathbb{Z}^2 : a - 2b \in 4\mathbb{Z}\}$라 합시다. $N$은 덧셈과 정수배에 닫혀 있고 $(0, 0)$을 품으므로 부분가군입니다. 증명을 그대로 따라가 봅니다.

$k = 2$: $\pi_2(N)$은 $N$의 원소의 둘째 좌표 전체이고, $(2, 1) \in N$이므로 $1 \in \pi_2(N)$, 곧 $\pi_2(N) = \mathbb{Z} = 1\mathbb{Z}$입니다. $c = 1$, $x = (2, 1)$로 잡습니다. $N' = N \cap W_1$은 $(a, 0)$ 꼴의 $N$의 원소, 곧 $a$가 $4$의 배수인 것들입니다.

$k = 1$: $\pi_1(N') = 4\mathbb{Z}$이므로 $c = 4$, $x = (4, 0)$이고, $N' \cap W_0 = \{0\}$의 기저는 길이 $0$인 열입니다. 그래서 $N'$의 기저는 $(4, 0)$입니다.

이어 붙이면 $(4, 0), (2, 1)$이 $N$의 기저입니다. 실제로 $(a, b) \in N$이면
$$
(a, b) = \frac{a - 2b}{4}(4, 0) + b(2, 1)
$$
이고 첫 계수는 정수이며, 두 계수는 둘째 좌표와 첫째 좌표에서 차례로 하나로 정해집니다.
:::

:::counterexample[ℤ[X]의 아이디얼 2ℤ[X] + Xℤ[X]는 자유 가군이 아니다]
$\mathbb{Z}[X]$는 정역이지만 유클리드 정역이 아닙니다. $\mathbb{Z}[X]$-가군 $\mathbb{Z}[X]$는 길이 $1$인 기저 $1$을 갖는데([[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (4)의 (ii)), 그 부분가군 $I = 2\mathbb{Z}[X] + X\mathbb{Z}[X]$에는 기저가 없습니다.

$I$에 길이 $n$인 기저가 있다고 합시다. $2 \in I$이므로 $I \ne \{0\}$이고, 가군의 일차독립과 기저의 (4)의 (i)에 의해 $n \ne 0$입니다. $n = 1$이고 기저가 $g$이면 $I = \mathbb{Z}[X]g = g\mathbb{Z}[X]$가 주 아이디얼이 되는데, [[euclidean-domain-examples|유클리드 정역의 예]]의 (4)에 의해 $I$는 주 아이디얼이 아닙니다. $n \ge 2$이면 기저의 첫 두 항 $f$, $g$에 대하여 $g \cdot f + (-f) \cdot g = 0$이고 계수 $g$는 $0$이 아니므로(기저의 항은 가군의 일차독립과 기저의 (4)의 (iii)에 의해 $0$이 아닙니다) 기저가 일차종속이 되어 모순입니다. 그러므로 (1)의 결론은 유클리드 정역이라는 가정 없이는 성립하지 않을 수 있습니다.
:::

:::counterexample[ℤ₆-가군 ℤ₆의 부분가군 {[0], [2], [4]}는 자유 가군이 아니다]
$\mathbb{Z}_6$은 단위원을 갖는 가환환이지만 정역이 아닙니다. $\mathbb{Z}_6$-가군 $\mathbb{Z}_6$은 길이 $1$인 기저 $[1]$을 가집니다. 그 부분가군 $N = \{[0], [2], [4]\}$를 봅시다. $N$의 모든 원소 $y$에서 $[3]y = [0]$입니다($[3][2] = [6] = [0]$, $[3][4] = [12] = [0]$). $N$에 길이 $1$ 이상인 기저가 있으면 그 첫 항 $y$에서 $[3]y = [0]$이고 $[3] \ne [0]$이므로, 첫 계수만 $[3]$이고 나머지가 $[0]$인 일차결합이 $[0]$이 되어 일차독립이 아닙니다. 길이 $0$인 열은 $N \ne \{[0]\}$이므로 기저가 아닙니다. 따라서 $N$은 자유 가군이 아닙니다.
:::

## 확인 질문

:::check[ℤ-가군 ℤ의 부분가군 6ℤ의 기저가 되는 길이 1인 열은 무엇인가?]
$6$과 $-6$, 이 둘뿐입니다. (3)에 의해 $6\mathbb{Z} = c\mathbb{Z}$인 모든 $c$에서 열 $c$는 기저이고, $6\mathbb{Z} = c\mathbb{Z}$인 $c$는 $6$과 연관원인 $\pm 6$입니다. 거꾸로 길이 $1$인 열 $c$가 기저이면 $c$가 $6\mathbb{Z}$를 생성하므로 $6\mathbb{Z} = \mathbb{Z}c = c\mathbb{Z}$입니다.
:::

:::check[ℤ²의 부분가군을 생성하는 열의 길이는 2보다 클 수 있는가?]
클 수 있습니다. $e_1, e_2, e_1 + e_2$는 $\mathbb{Z}^2$를 생성하는 길이 $3$인 열입니다. (2)가 말하는 것은 길이가 $2$ 이하인 기저가 **있다**는 것이고, 생성하는 열이 모두 짧다는 것은 아닙니다. 다만 일차독립인 열의 길이는 [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 (2)의 (i)에 의해 늘 $2$ 이하입니다.
:::
