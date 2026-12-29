---
title: 국소환과 주 아이디얼 정역 위의 사영 가군
title_en: Projective Modules over Local Rings and Principal Ideal Domains
aliases: [국소환 위의 사영 가군, 주 아이디얼 정역 위의 사영 가군, 국소환 위의 사영 가군은 자유 가군, projective modules over a local ring, projective modules over a PID, local freeness]
kind: theorem
field: ring-theory
msc: ["13C10", "13H99"]
level: undergrad
summary: "국소환 위의 사영 가군은 자유 가군이고 최소 생성계가 그 기저이다. 주 아이디얼 정역 위에서는 기저가 있는 가군의 부분가군에 기저가 있고, 유한생성 가군이 사영 가군인 것, 자유 가군인 것, 꼬임 없는 가군인 것이 서로 같다."
requires: [integers-modulo-n, integral-domain, rational-numbers-field, principal-ideal-domain, local-ring, minimal-generators-over-a-local-ring, monic-relation-of-an-endomorphism, module, module-homomorphism, kernel-and-image-of-module-homomorphism, generated-submodule, submodule-examples, quotient-module, direct-sum-of-modules, internal-direct-sum-of-submodules, independence-and-basis-of-modules, free-module, submodules-of-free-module-over-euclidean-domain, torsion-submodule, torsion-free-finitely-generated-module-is-free, exact-sequence-of-modules, split-exact-sequence, finitely-generated-projective-module]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "K-groups 절(Section 00JC), Lemma 00JJ, algebra.tex:13136–13162; Example 0FJ8, 13070–13098"
    checked: original
    note: "(1)의 (i)의 근거이다. 출처는 잉여체 위의 기저를 들어 올린 생성원으로 전사 u 를 만들고, 갈라진다는 것에서 Ker u 가 자신의 𝔪 배와 같다는 것을 얻어 나카야마 보조정리로 끝낸다. (1)의 (i)은 같은 길을 가되, 핵의 원소의 계수가 𝔪 에 든다는 것을 써서 그 등식을 원소로 적었다. Example 0FJ8 은 주 아이디얼 정역 위의 유한생성 사영 가군이 유한생성 자유 가군이라고 증명 없이 말한다. (2)의 (ii)의 일부이다."
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "9장 2절, Lemma 2.2, p.494; 10장 5절, Theorem 5.4, p.569; 4장 7절, Proposition 7.3, p.208"
    checked: original
    note: "국소환 위의 사영 가군이 자유 가군이라는 것과, 같은 뜻의 멱등행렬 꼴을 함께 진술하고 행렬로 증명한다. 여기서는 가군 꼴만 싣는다. Theorem 5.4 는 유한생성 아이디얼이 모두 주 아이디얼인 정역(Bézout domain) 위에서 유한생성 사영 가군이 자유 가군이라는 것이고, 제시 행렬을 삼각 행렬로 줄여 증명한다. Proposition 7.3 은 주 아이디얼 정역 위의 유한 표시 가군을 순환 가군의 직합으로 나누며, (2)의 (iv)는 그 가운데 자유 가군인 부분만 떼어 낸 것이다."
  - ref: stacks-project-more-algebra
    loc: "Torsion free modules 절(Section 0549), Lemma 0AUU, more-algebra.tex:4852–4870; Lemma 0AUW 의 (3), 4942–4982; Structure of modules over a PID 절(Section 0ASL), Lemma 0ASV, 38302–38335"
    checked: original
    note: "(2)의 근거이다. Lemma 0AUU 는 정역 위의 유한생성 꼬임 없는 가군을 분수체 위의 벡터공간을 거쳐 유한생성 자유 가군에 넣는다. 여기서는 분수체로 가지 않고 생성원 가운데 일차독립인 가장 긴 부분열이 생성하는 부분가군에 넣는다. Lemma 0AUW 의 (3)은 자유 가군의 부분가군에 관한 귀납으로 끝나며, (2)의 (i)이 그 귀납이다. Lemma 0ASV 는 유한생성 가군을 자유 가군과 R/fR 꼴의 직합으로 나누며, (2)의 (iv)를 품는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이라 하자. 사영 가군은 [[finitely-generated-projective-module|유한생성 사영 가군]]의 것이고 늘 유한생성이다. 일차독립과 기저는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것, 자유 가군(길이가 유한한 기저가 있는 가군)은 [[free-module|자유 가군과 기저의 보편 성질]]의 것, 유한생성은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것, 직합 $\oplus$와 $R^n$($n \ge 0$)은 [[direct-sum-of-modules|가군의 유한 직합]]의 것, $\cong$은 [[module-homomorphism|가군 준동형]]의 것이다.

1. (국소환) $(R, \mathfrak{m})$이 [[local-ring|국소환]]이고 $P$가 사영 $R$-가군이라 하자. 최소 생성계는 [[minimal-generators-over-a-local-ring|국소환 위의 최소 생성계]]의 것이고, $d$는 $P$의 최소 생성계의 길이이다.
   - (i) $P$의 최소 생성계는 모두 $P$의 기저이다. 따라서 $P$는 자유 가군이고 $P \cong R^d$이다.
   - (ii) 거꾸로 $P$의 기저는 모두 최소 생성계이다. 따라서 $P$의 기저의 길이는 모두 $d$이다. 특히 $m, n \ge 0$에 대하여 $R^m \cong R^n$인 것은 정확히 $m = n$일 때이다.
2. (주 아이디얼 정역) $D$가 [[principal-ideal-domain|주 아이디얼 정역]]이라 하자. 꼬임 부분가군 $M_{\mathrm{tor}}$와 꼬임 없는 가군은 [[torsion-submodule|꼬임 부분가군]]의 것이다.
   - (i) $n \ge 0$이고 $M$이 길이 $n$인 기저가 있는 $D$-가군이면, $M$의 모든 부분가군에는 길이가 $n$ 이하인 기저가 있다.
   - (ii) $M$이 유한생성 $D$-가군이면 다음 셋은 서로 같다: $M$은 사영 가군이다, $M$은 자유 가군이다, $M$은 꼬임 없는 가군이다.
   - (iii) 사영 $D$-가군의 부분가군은 모두 사영 가군이다.
   - (iv) $M$이 유한생성 $D$-가군이면, $M \cong M_{\mathrm{tor}} \oplus D^r$인 정수 $r \ge 0$이 있다.
:::

:::english
Let $R$ be a commutative ring with unity in the sense of the entry on modules. Projective modules are those of the entry on finitely generated projective modules and are always finitely generated. Linear independence and bases are those of the entry on independence and bases of modules, free modules (modules with a basis of finite length) are those of the entry on free modules, finitely generated is as in the entry on generated submodules, the direct sum $\oplus$ and $R^n$ ($n \ge 0$) are those of the entry on finite direct sums, and $\cong$ is that of the entry on module homomorphisms.

1. (Local rings) Let $(R, \mathfrak{m})$ be a local ring and $P$ a projective $R$-module. Minimal systems of generators are those of the entry on minimal generators over a local ring, and $d$ is the length of a minimal system of generators of $P$.
   - (i) Every minimal system of generators of $P$ is a basis of $P$. Hence $P$ is a free module and $P \cong R^d$.
   - (ii) Conversely, every basis of $P$ is a minimal system of generators. Hence all bases of $P$ have length $d$. In particular, for $m, n \ge 0$, $R^m \cong R^n$ if and only if $m = n$.
2. (Principal ideal domains) Let $D$ be a principal ideal domain. The torsion submodule $M_{\mathrm{tor}}$ and torsion-free modules are those of the entry on torsion submodules.
   - (i) If $n \ge 0$ and $M$ is a $D$-module with a basis of length $n$, then every submodule of $M$ has a basis of length at most $n$.
   - (ii) If $M$ is a finitely generated $D$-module, the following three are equivalent: $M$ is a projective module, $M$ is a free module, $M$ is a torsion-free module.
   - (iii) Every submodule of a projective $D$-module is a projective module.
   - (iv) If $M$ is a finitely generated $D$-module, there is an integer $r \ge 0$ with $M \cong M_{\mathrm{tor}} \oplus D^r$.
:::

## 직관

사영 가군은 자유 가군의 직합인자입니다. 직합인자는 자유 가군보다 넓은 말이지만, 환에 따라서는 둘이 같습니다. 이 항목은 그런 환 두 종류를 봅니다.

국소환에서는 생성원을 줄일 수 있는 만큼 줄이면 됩니다. 최소 생성계 사이에 관계식이 있으면 그 계수는 모두 $\mathfrak{m}$에 속합니다. $P$가 사영 가군이면 관계식 전체의 가군 $K$가 $R^d$에서 떨어져 나오는 인자이므로, $K$의 원소는 $K$의 원소들의 $\mathfrak{m}$-계수 일차결합이 됩니다. 곧 $K = \mathfrak{m}K$이고, 나카야마 보조정리에 의해 $K$는 영가군입니다. 관계식이 없으니 최소 생성계가 기저입니다.

주 아이디얼 정역에서는 길이 $n$인 기저가 있는 가군의 부분가군을 좌표 하나씩 벗겨 냅니다. 마지막 좌표로 나타나는 값 전체는 아이디얼이고, 그것이 원소 하나로 생성되므로 그 원소를 좌표로 갖는 원소 하나만 떼어 내면 됩니다. [[submodules-of-free-module-over-euclidean-domain|유클리드 정역 위 자유 가군의 부분가군]]과 [[torsion-free-finitely-generated-module-is-free|꼬임 없는 유한생성 가군은 자유 가군]]에서 유클리드 정역에 대해 보인 것의 일부를, 나머지 있는 나눗셈 없이 주 아이디얼이라는 것만으로 다시 증명한 것입니다.

## 증명

:::idea
(1)은 최소 생성계의 관계식 가군이 자신의 $\mathfrak{m}$배와 같다는 것을 보인다. (2)는 마지막 좌표의 값이 이루는 아이디얼의 생성원으로 귀납하고, 꼬임 없는 가군은 $0$이 아닌 스칼라를 곱하여 자유 가군 안에 넣는다.
:::

:::hint
$\lambda : R^d \to P$의 단면 $s$가 있을 때, $\operatorname{Ker} \lambda$의 원소 $v$를 $v - s(\lambda(v))$로 적어 보라. 여기에 $v = \sum r_i e_i$를 넣으면 무엇이 되는가?
:::

:::hint
$D^{n+1}$의 부분가군 $N$에서 마지막 좌표가 $0$인 원소를 모으면 $D^n$의 부분가군과 같은 것이 된다. 나머지는 원소 몇 개로 채울 수 있는가?
:::

:::hint
꼬임 없는 가군의 생성원 가운데 일차독립인 가장 긴 부분열을 잡으면, 나머지 생성원은 $0$이 아닌 스칼라를 곱했을 때 어디에 드는가?
:::

:::proof
**1의 증명.** (i) $x_1, \dots, x_d$가 $P$의 최소 생성계이고 $\lambda : R^d \to P$가 그 일차결합 사상이라 하자. $d = 0$이면 $P$는 영가군이고 길이 $0$인 열이 그 기저이다. $d \ge 1$이라 하자. $\lambda$는 전사이므로 유한생성 사영 가군의 (1)의 (ii)에 의해 $\lambda \circ s = i_P$인 $R$-준동형 $s : P \to R^d$가 있다. $K = \operatorname{Ker} \lambda$로 두고, $1 \le i \le d$에서 $k_i = e_i - s(\lambda(e_i))$라 하자. $\lambda(k_i) = \lambda(e_i) - \lambda(e_i) = 0$이므로 $k_i \in K$이다.

$v = \sum_{i=1}^{d} r_i e_i \in K$라 하자. $\lambda(v) = 0$이므로
$$
\begin{aligned}
v &= v - s(\lambda(v)) \\
&= \sum_{i=1}^{d} r_i\bigl(e_i - s(\lambda(e_i))\bigr) \\
&= \sum_{i=1}^{d} r_i k_i
\end{aligned}
$$
이다. 따라서 $K$는 $k_1, \dots, k_d$로 생성되고, 유한생성이다. 또 $\sum_{i=1}^{d} r_i x_i = \lambda(v) = 0$이므로 국소환 위의 최소 생성계의 (3)의 (iv)에 의해 모든 $r_i$가 $\mathfrak{m}$에 속하고, $v \in \mathfrak{m}K$이다($\mathfrak{m}K$는 [[monic-relation-of-an-endomorphism|자기준동형의 모닉 관계식]]의 것이다). 곧 $K = \mathfrak{m}K$이다. $\mathfrak{m}$은 진아이디얼이므로 국소환의 (5)에 의해 $K$는 영가군이다. 따라서 $\lambda$는 단사이고, 가군의 일차독립과 기저의 (1)에 의해 $x_1, \dots, x_d$는 기저이며 $R^d \cong P$이다.

(ii) $b_1, \dots, b_n$이 $P$의 기저라 하자. 이 열은 $P$를 생성하므로 국소환 위의 최소 생성계의 (3)의 (ii)에 의해 최소 생성계인 부분열을 갖는다. 그 부분열에서 빠진 항 $b_j$가 있으면, $b_j$는 나머지 항의 일차결합이다. 이것은 $b_1, \dots, b_n$이 일차독립이라는 것에 어긋난다. 따라서 부분열은 전체이고, $b_1, \dots, b_n$은 최소 생성계이며 $n = d$이다. $R^m \cong R^n$이면 가군의 일차독립과 기저의 (6)의 (v)에 의해 $R^n$에는 길이 $m$인 기저와 길이 $n$인 기저가 있고, $R^n$은 유한생성 사영 가군의 (3)에 의해 사영 가군이므로 $m = n$이다. $m = n$이면 $R^m = R^n$이다.

**2의 (i)의 증명.** 좌표 동형사상과 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (6)의 (ii)에 의해 $M = D^n$이라 해도 된다. $n$에 관한 귀납으로 보인다. $n = 0$이면 부분가군은 영가군뿐이고 길이 $0$인 열이 그 기저이다.

$D^n$에서 성립한다고 하고 $N$이 $D^{n+1}$의 부분가군이라 하자. $D^{n+1}$의 원소를 마지막 성분으로 보내는 $D$-준동형을 $p : D^{n+1} \to D$라 하고, $N' = N \cap \operatorname{Ker} p$로 두자. 가군의 유한 직합의 (9)의 (i)에 의해 $\operatorname{Ker} p$는 $D^n$과 동형이므로, $N'$은 $D^n$의 어떤 부분가군과 동형이고 귀납 가정에 의해 길이가 $n$ 이하인 기저를 갖는다. $p(N)$은 $D$의 부분가군, 곧 아이디얼이므로 $p(N) = aD$인 $a \in D$가 있다.

$a = 0$이면 $N = N'$이므로 끝났다. $a \ne 0$이라 하자. $p(y) = a$인 $y \in N$을 하나 잡는다. $x \in N$이면 $p(x) = ca$인 $c \in D$가 있고 $x - cy \in N'$이므로 $N = N' + Dy$이다. $c \in D$이고 $cy \in N'$이면 $ca = p(cy) = 0$이고 $D$가 [[integral-domain|정역]]이므로 $c = 0$이다. 따라서 $N' \cap Dy = \{0\}$이고 길이 $1$인 열 $y$는 $Dy$의 기저이다. [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (3)에 의해 $N$은 $N'$과 $Dy$의 내부 직합이고, 가군의 일차독립과 기저의 (8)의 (ii)에 의해 $N'$의 기저에 $y$를 이어 붙인 열은 $N$의 기저이다. 그 길이는 $n + 1$ 이하이다.

**2의 (ii)의 증명.** $M$이 자유 가군이면 유한생성 사영 가군의 (3)에 의해 사영 가군이다.

$M$이 사영 가군이면 유한생성 사영 가군의 (1)의 (iv)에 의해 $\rho \circ s = i_M$인 $\rho : D^n \to M$, $s : M \to D^n$이 있다. $s$는 단사이므로 $M$은 $D^n$의 부분가군 $\operatorname{Ran} s$와 동형이고, 꼬임 부분가군의 (6)의 (ii), (4), (3)의 (iii)에 의해 꼬임 없는 가군이다.

$M$이 꼬임 없는 가군이고 $x_1, \dots, x_n$이 $M$을 생성한다고 하자. 이 열의 부분열 가운데 일차독립인 것이 있으므로(길이 $0$인 열), 그 가운데 길이가 가장 긴 것 하나를 $y_1, \dots, y_r$이라 하고 $L = \operatorname{span}_D(y_1, \dots, y_r)$로 두자. 각 $i$에서 $c_i x_i \in L$이고 $c_i \ne 0$인 $c_i \in D$가 있음을 보인다. $x_i$의 자리가 부분열에 들어 있으면 $c_i = 1$로 둔다. 들어 있지 않으면 그 자리를 더한 부분열은 길이가 $r + 1$이므로 일차종속이고, 하나 이상이 $0$이 아닌 $c_i, a_1, \dots, a_r \in D$로 $c_i x_i + \sum_{j=1}^{r} a_j y_j = 0$이다. $c_i = 0$이면 $y_1, \dots, y_r$이 일차독립이라는 것에 어긋나므로 $c_i \ne 0$이고 $c_i x_i \in L$이다.

$c = c_1 \cdots c_n$으로 두면($n = 0$이면 $c = 1$) $D$가 정역이므로 $c \ne 0$이고, 모든 $i$에서 $cx_i \in L$이므로 $cM \subseteq L$이다. $M$이 꼬임 없으므로 $x$를 $cx$로 보내는 $D$-준동형 $M \to L$은 단사이고, $M$은 $L$의 부분가군과 동형이다. $L$은 $y_1, \dots, y_r$을 기저로 가지므로 (i)에 의해 $M$은 자유 가군이다.

**2의 (iii)의 증명.** 사영 가군은 (ii)에 의해 자유 가군이고, 그 부분가군은 (i)에 의해 자유 가군이며, 자유 가군은 사영 가군이다.

**2의 (iv)의 증명.** [[quotient-module|몫가군]]의 (4)와 꼬임 부분가군의 (2)에 의해 $M/M_{\mathrm{tor}}$는 유한생성이고 꼬임 없는 가군이므로, (ii)에 의해 길이 $r$인 기저를 갖는 $r \ge 0$이 있다. [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 (4)의 (i)의 짧은 완전열 $0 \to M_{\mathrm{tor}} \to M \to M/M_{\mathrm{tor}} \to 0$은 [[split-exact-sequence|갈라지는 짧은 완전열]]의 (4)에 의해 갈라지고, 같은 항목의 (1)에 의해 $M \cong M_{\mathrm{tor}} \oplus M/M_{\mathrm{tor}} \cong M_{\mathrm{tor}} \oplus D^r$이다.
:::

## 예시와 반례

:::example[국소환 $\mathbb{Z}_4$]
$\mathbb{Z}_4$([[integers-modulo-n|법 n의 정수]])는 국소환이고 $\mathfrak{m} = \{[0], [2]\}$입니다. 부분가군 $\mathfrak{m}$은 유한생성이지만 사영 가군이 아닙니다. 사영 가군이라면 (1)에 의해 어떤 $d$에서 $\mathbb{Z}_4^d$와 동형이고 원소가 $4^d$개여야 하는데, $\mathfrak{m}$의 원소는 $2$개입니다. 최소 생성계는 $[2]$ 하나이고, 관계식 $[2][2] = [0]$의 계수 $[2]$는 정말로 $\mathfrak{m}$에 속합니다.
:::

:::example[부분가군의 기저]
$D = \mathbb{Z}$이고 $N$이 $\mathbb{Z}^2$에서 두 성분의 합이 짝수인 원소 전체라 합시다. 마지막 성분으로 나타나는 값은 정수 전체이므로 $a = 1$이고, $y = (1, 1)$을 잡을 수 있습니다. 마지막 성분이 $0$인 $N$의 원소는 $(2c, 0)$ 꼴이므로 $(2, 0)$이 $N'$의 기저입니다. 따라서 $(2, 0), (1, 1)$이 $N$의 기저입니다. 예컨대 $(5, 3) = (2, 0) + 3(1, 1)$입니다.
:::

:::counterexample[국소환이 아니면 사영 가군이 자유 가군이 아닐 수 있다]
$\mathbb{Z}_6$에서는 $[2]$와 $[3]$이 가역원이 아니지만 그 차 $[1]$이 가역원이므로 $\mathbb{Z}_6$은 국소환이 아닙니다. 유한생성 사영 가군의 (7)에서 본 대로 $\{[0], [3]\}$은 사영 가군이지만 자유 가군이 아닙니다. 영가군이 아닌 자유 가군을 통째로 없애는 스칼라는 $0$뿐인데, 이 부분가군은 $[2]$가 없앱니다.
:::

:::counterexample[유한생성이 아닌 꼬임 없는 가군]
$\mathbb{Z}$-가군 $\mathbb{Q}$([[rational-numbers-field|유리수체]])는 꼬임 없는 가군입니다. $0$이 아닌 정수 $d$와 유리수 $x$에서 $dx = 0$이면 $x = 0$이기 때문입니다. 그러나 [[submodule-examples|부분가군의 예]]의 (2)에서 본 대로 유한생성이 아니므로 이 강의의 뜻에서 자유 가군도 사영 가군도 아닙니다. (2)의 (ii)에서 유한생성이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$(R, \mathfrak{m})$이 국소환이고 $I$가 $R$의 $\{0\}$이 아닌 유한생성 아이디얼입니다. $I$가 사영 가군이면 $I$는 주 아이디얼일까요?]
그렇습니다. (1)에 의해 $I$에는 길이 $d$인 기저 $b_1, \dots, b_d$가 있습니다. $d \ge 2$이면 $b_2 b_1 + (-b_1) b_2 = 0$은 계수 $b_2$, $-b_1$이 $0$이 아닌 관계식이므로 일차독립에 어긋납니다($b_1 = 0$이면 $b_1$이 든 열은 일차종속이므로 $b_1 \ne 0$입니다). $I \ne \{0\}$이므로 $d = 1$이고 $I = b_1R$입니다.
:::

:::check[$D$가 주 아이디얼 정역이고 $M$이 유한생성 $D$-가군일 때, $M$이 사영 가군인지 알아보려면 무엇을 확인하면 될까요?]
$0$이 아닌 스칼라를 곱해 $0$이 되는 $0$이 아닌 원소가 있는지 보면 됩니다. (2)의 (ii)에 의해 그런 원소가 없는 것이 사영 가군인 것과 같습니다. 예컨대 $\mathbb{Z} \oplus \mathbb{Z}_3$에서는 $3(0, [1]) = 0$이므로 사영 가군이 아닙니다.
:::
