---
title: 꼬임 없는 유한생성 가군은 자유
title_en: A Torsion-Free Finitely Generated Module Is Free
aliases: [꼬임 없는 유한생성 가군, 유한생성 가군의 자유 계수, 꼬임 부분가군과 자유 부분, torsion-free finitely generated module is free, free rank of a finitely generated module]
kind: theorem
field: ring-theory
msc: ["13C10", "13C12"]
level: undergrad
summary: 유클리드 정역 D 위의 유한생성 가군은 꼬임 없을 때에만 자유 가군이다. 유한생성 가군 M 에서 M/M_tor 는 자유 가군이고, 그 자유 계수를 M 의 자유 계수라 한다. 이것은 구조 정리의 어떤 분해에서도 D 의 개수 r 과 같고, M 은 꼬임 부분가군과 Dʳ 과 동형인 부분가군의 내부 직합이다. 꼬임 없는 유한생성 가군의 부분가군은 자유 가군이고, 직합의 자유 계수는 자유 계수의 합이다.
requires: [set, function, injective-surjective-bijective, rational-numbers-field, field, integral-domain, euclidean-domain, module, modules-vector-spaces-and-abelian-groups, submodule, generated-submodule, module-homomorphism, kernel-and-image-of-module-homomorphism, quotient-module, direct-sum-of-modules, internal-direct-sum-of-submodules, independence-and-basis-of-modules, free-module, rank-of-free-module-over-a-domain, submodules-of-free-module-over-euclidean-domain, matrix-over-a-ring, smith-normal-form, cokernel-of-a-matrix, torsion-submodule, structure-theorem-invariant-factor-form, finitely-generated-module-is-quotient-of-free, dimension-over-a-field]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Finitely Generated Modules over PIDs 장, Classifications 절의 Invariant Factors 소절: 'Classification of Finitely Generated Modules over a PID using Invariant Factors'(thm-ftfgmopidiff), source/main.ptx:17383–17414; 'Invariant Factors'(def-invariant-factors), 17416–17427; 그 뒤의 remark, 17429–17433. Qualifying Exams 부록, May 2019 절의 'Problem 5', 27398–27453"
    checked: original
    note: "출처의 remark 는 분류 정리를 M 이 자유 부분가군 R^r 과 꼬임 부분가군 'Tor(M) = R/(d_1) ⊕ ⋯ ⊕ R/(d_k)' 로 나뉜다는 말로 읽는다(17431). (3)이 이것을 내부 직합으로 진술한 것이고, 출처의 R^r 은 M 의 부분가군이 아니라 그것과 동형인 부분가군이다. 출처 'Invariant Factors' 는 분류 정리의 동형이 있을 때 M 이 'free rank r' 를 갖는다고 정의하고(17422), 분류 정리의 진술이 r 의 유일성을 주장한다(17392). 이 항목의 (2)는 자유 계수를 M/M_tor 의 자유 계수로 정의하여, 어느 분해에서나 r 이 이것과 같다는 것을 분해 하나하나에서 증명한다. 예 'ℤ ⊕ ℤ를 (7, 11)이 생성하는 부분가군으로 나눈 몫'은 출처 'Problem 5' 의 가군 (ℤ ⊕ ℤ)/⟨(7, 11)⟩ 과 같다. 출처는 이 가군이 꼬임 없음을 원소의 계산으로 보이고(27412–27451), 이 항목은 스미스 표준형으로 ℤ 와 동형임을 보인다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$D$가 [[euclidean-domain|유클리드 정역]]이라 하자. $D$-가군과 영가군은 [[module|가군]]의 것, 부분가군은 [[submodule|부분가군]]의 것, 유한생성 가군과 생성은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이다. 동형사상과 $\cong$은 [[module-homomorphism|가군 준동형]]의 것이고, 몫가군은 [[quotient-module|몫가군]]의 것이다. 직합 $\bigoplus$과 $D^n$은 [[direct-sum-of-modules|가군의 유한 직합]]의 것, 내부 직합은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 것이다. 자유 가군과 기저는 [[free-module|자유 가군과 기저의 보편 성질]]의 것이고, 자유 가군의 자유 계수는 [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 것이다. 꼬임 원소, $M_{\mathrm{tor}}$, 꼬임 없는 가군, 꼬임 가군은 [[torsion-submodule|꼬임 부분가군]]의 것이고, $\mathcal{Z}(d; r)$, 구조 정리의 조건, $P$, $Q$는 [[structure-theorem-invariant-factor-form|유한생성 가군의 구조 정리(불변 인자 꼴)]]의 것이다. $M$은 유한생성 $D$-가군이다.

1. (판정) $M$이 자유 가군인 것은 정확히 $M$이 꼬임 없는 가군일 때이다.
2. (자유 계수) $M/M_{\mathrm{tor}}$는 자유 가군이다. 그 자유 계수를 $M$의 **자유 계수**라 한다. $M$이 자유 가군이면 이것은 자유 가군 $M$의 자유 계수와 같다. 또 $d_1, \dots, d_s$가 모두 $0$이 아닌 $D$의 원소의 열이고 $r$가 $0$ 이상인 정수이며 $M \cong \mathcal{Z}(d; r)$이면, $r$는 $M$의 자유 계수이다. 특히 구조 정리의 조건을 만족하는 $d$, $r$로 $M \cong \mathcal{Z}(d; r)$이면 $r$는 $M$의 자유 계수이다. $M \cong M'$이면 $M'$의 자유 계수는 $M$의 자유 계수와 같다.
3. (꼬임 부분과 자유 부분) $r$가 $M$의 자유 계수이면, $M$의 부분가군 $F$로서 $F \cong D^r$이고 $M$이 $M_{\mathrm{tor}}$와 $F$의 내부 직합인 것이 있다. 따라서 $M \cong M_{\mathrm{tor}} \oplus D^r$이다.
4. (꼬임 가군) $M$이 꼬임 가군인 것은 정확히 $M$의 자유 계수가 $0$일 때이다.
5. (부분가군) $M$이 꼬임 없고 자유 계수가 $r$이면, $M$의 모든 부분가군은 길이가 $r$ 이하인 기저를 갖는 자유 가군이다.
6. (직합) $M'$도 유한생성 $D$-가군이면 $M \oplus M'$은 유한생성 가군이고, 그 자유 계수는 $M$의 자유 계수와 $M'$의 자유 계수의 합이다.
7. (체 위에서) $D$가 [[field|체]]이면 $M$은 자유 가군이고, $M$의 자유 계수는 [[dimension-over-a-field|체 위의 차원]]의 $\dim_D M$이다.
:::

:::english
Let $D$ be a Euclidean domain. $D$-modules and the zero module are as in the entry on modules, submodules as in the entry on submodules, and finitely generated modules and generation as in the entry on generated submodules. Isomorphisms and $\cong$ are those of the entry on module homomorphisms, and quotient modules those of the entry on quotient modules. Direct sums $\bigoplus$ and $D^n$ are those of the entry on finite direct sums of modules, and internal direct sums those of the entry on internal direct sums of submodules. Free modules and bases are those of the entry on free modules, and the rank of a free module is that of the entry on the rank of a free module over a domain. Torsion elements, $M_{\mathrm{tor}}$, torsion-free modules and torsion modules are those of the entry on the torsion submodule, and $\mathcal{Z}(d; r)$, the structure-theorem condition, $P$ and $Q$ are those of the entry on the structure theorem (invariant factor form). Let $M$ be a finitely generated $D$-module.

1. (Criterion) $M$ is free precisely when $M$ is torsion-free.
2. (Free rank) $M/M_{\mathrm{tor}}$ is free. Its rank is called the **free rank** of $M$. If $M$ is free, this equals the rank of the free module $M$. Moreover, if $d_1, \dots, d_s$ is a sequence of nonzero elements of $D$, $r$ is an integer $\ge 0$, and $M \cong \mathcal{Z}(d; r)$, then $r$ is the free rank of $M$. In particular, if $M \cong \mathcal{Z}(d; r)$ with $d$, $r$ satisfying the structure-theorem condition, then $r$ is the free rank of $M$. If $M \cong M'$, the free rank of $M'$ equals that of $M$.
3. (Torsion part and free part) If $r$ is the free rank of $M$, there is a submodule $F$ of $M$ with $F \cong D^r$ such that $M$ is the internal direct sum of $M_{\mathrm{tor}}$ and $F$. Hence $M \cong M_{\mathrm{tor}} \oplus D^r$.
4. (Torsion modules) $M$ is a torsion module precisely when the free rank of $M$ is $0$.
5. (Submodules) If $M$ is torsion-free of free rank $r$, every submodule of $M$ is free with a basis of length at most $r$.
6. (Direct sums) If $M'$ is also a finitely generated $D$-module, then $M \oplus M'$ is finitely generated and its free rank is the sum of the free ranks of $M$ and $M'$.
7. (Over a field) If $D$ is a field, then $M$ is free and the free rank of $M$ is $\dim_D M$ in the sense of the entry on dimension over a field.
:::

## 직관

정수 위의 가군 $\mathbb{Z}/2\mathbb{Z}$는 원소 $1 + 2\mathbb{Z}$가 하나 있으면 생성되지만, 그 원소의 $2$배가 $0$이라 기저가 될 수 없습니다. 자유 가군에서는 기저의 원소가 어떤 영이 아닌 스칼라에도 죽지 않으므로, 꼬임 원소가 있으면 자유 가군이 아닙니다. 이 항목의 (1)은 거꾸로 유한생성이면 꼬임 원소가 없다는 것만으로 기저가 생긴다는 것입니다. 구조 정리에서 꼬임 없는 가군은 $D/d_iD$ 성분을 가질 수 없고, 남는 것은 $D^r$뿐이기 때문입니다.

일반의 유한생성 가군에서는 꼬임 부분가군을 나눠 꼬임을 없애면 자유 가군이 남습니다. 그 자유 계수는 가군 자체로 정해지는 수이고, 구조 정리의 분해를 어떻게 잡든 $D$의 개수와 같습니다. 이것이 자유 계수를 분해에 기대지 않고 정의하는 방법입니다.

유한생성이라는 가정은 빠질 수 없습니다. 아래의 반례처럼 $\mathbb{Q}$는 꼬임 없는 $\mathbb{Z}$-가군이지만 자유 가군이 아닙니다.

## 증명

:::proof
**(1)의 증명.** $M$이 자유 가군이면 [[torsion-submodule|꼬임 부분가군]]의 (6)의 (ii)에 의해 꼬임 없다. 거꾸로 $M$이 꼬임 없다고 하자. 구조 정리(불변 인자 꼴)의 (2)에 의해 구조 정리의 조건을 만족하는 $d_1, \dots, d_s$, $r$와 동형사상 $\varphi : M \to \mathcal{Z}(d; r)$가 있다. 꼬임 부분가군의 (3)의 (iii)에 의해 $\mathcal{Z}(d; r)$도 꼬임 없고, $d_1, \dots, d_s$는 모두 $0$이 아니고 가역원이 아니므로 구조 정리의 (4)의 (iv)에 의해 $s = 0$이다. 그래서 $\mathcal{Z}(d; r) = D^r$이고 $M \cong D^r$이다. [[free-module|자유 가군과 기저의 보편 성질]]의 (1)에 의해 $M$은 자유 가군이다.

**(2)의 증명.** 구조 정리의 (5)에 의해 어떤 $r \ge 0$에서 $M/M_{\mathrm{tor}} \cong D^r$이고, 자유 가군과 기저의 보편 성질의 (1)에 의해 $M/M_{\mathrm{tor}}$는 자유 가군이다.

$M$이 자유 가군이면 (1)에 의해 $M_{\mathrm{tor}} = \{0_M\}$이고, [[quotient-module|몫가군]]의 (5)에 의해 $M \cong M/\{0_M\} = M/M_{\mathrm{tor}}$이다. [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 (4)의 (ii)에 의해 두 자유 가군의 자유 계수는 같다.

$d_1, \dots, d_s$가 모두 $0$이 아니고 $M \cong \mathcal{Z}(d; r)$이면, 구조 정리의 (5)에 의해 $M/M_{\mathrm{tor}} \cong D^r$이다. 자유 계수의 (4)의 (i)에 의해 $M/M_{\mathrm{tor}}$의 자유 계수는 $r$이다. 구조 정리의 조건을 만족하는 열은 항이 모두 $0$이 아니므로 이 경우에 든다.

$M \cong M'$이면 $M'$도 유한생성 가군이고([[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (6)의 (iii)), 꼬임 부분가군의 (3)의 (iii)에 의해 $M/M_{\mathrm{tor}} \cong M'/M'_{\mathrm{tor}}$이다. 자유 계수의 (4)의 (ii)에 의해 두 몫의 자유 계수는 같다.

**(3)의 증명.** 구조 정리의 (2)에 의해 구조 정리의 조건을 만족하는 $d$, $r'$과 동형사상 $\varphi : M \to N = \mathcal{Z}(d; r')$이 있고, (2)에 의해 $r' = r$이다. 구조 정리의 (4)의 (iii)에 의해 $N$은 $P$와 $Q$의 내부 직합이고 $Q \cong D^r$이다. [[module-homomorphism|가군 준동형]]의 (4)의 (i)에 의해 $\varphi^{-1} : N \to M$은 동형사상이므로, [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (8)에 의해 $M$은 $\varphi^{-1}(P)$와 $F = \varphi^{-1}(Q)$의 내부 직합이다. 구조 정리의 (5)에 의해 $\varphi(M_{\mathrm{tor}}) = P$이므로 $\varphi^{-1}(P) = M_{\mathrm{tor}}$이다. 핵과 상의 (6)의 (ii)에 의해 $F \cong Q$이고, 가군 준동형의 (4)의 (iii)에 의해 $F \cong D^r$이다.

내부 직합의 (2)의 (iii)에 의해 합 준동형 $M_{\mathrm{tor}} \oplus F \to M$은 동형사상이다. $F \cong D^r$을 둘째 성분에, 항등사상을 첫째 성분에 쓰면 [[direct-sum-of-modules|가군의 유한 직합]]의 (6)에 의해 $M_{\mathrm{tor}} \oplus F \cong M_{\mathrm{tor}} \oplus D^r$이다. 가군 준동형의 (4)의 (iii)에 의해 $M \cong M_{\mathrm{tor}} \oplus D^r$이다.

**(4)의 증명.** (3)의 $\varphi$, $d$, $r$에서 꼬임 부분가군의 (3)의 (iii)에 의해 $M$이 꼬임 가군인 것은 정확히 $\mathcal{Z}(d; r)$이 꼬임 가군일 때이고, 구조 정리의 (4)의 (iv)에 의해 그것은 정확히 $r = 0$일 때이다. (2)에 의해 $r$는 $M$의 자유 계수이다.

**(5)의 증명.** (1)에 의해 $M$은 자유 가군이고, (2)에 의해 $M$의 자유 계수는 자유 가군 $M$의 자유 계수 $r$이므로 $M$에는 길이 $r$인 기저가 있다. [[submodules-of-free-module-over-euclidean-domain|유클리드 정역 위 자유 가군의 부분가군]]의 (1)에 의해 $M$의 모든 부분가군은 길이가 $r$ 이하인 기저를 갖는다.

**(6)의 증명.** [[finitely-generated-module-is-quotient-of-free|유한생성 가군은 자유 가군의 몫]]의 (3)의 (ii)에 의해 $M \oplus M'$은 유한생성 가군이다. 꼬임 부분가군의 (5)에 의해 $(M \oplus M')_{\mathrm{tor}} = M_{\mathrm{tor}} \oplus M'_{\mathrm{tor}}$이고, 가군의 유한 직합의 (8)에 의해
$$
\begin{aligned}
&(M \oplus M')/(M_{\mathrm{tor}} \oplus M'_{\mathrm{tor}}) \\
&\quad \cong (M/M_{\mathrm{tor}}) \oplus (M'/M'_{\mathrm{tor}})
\end{aligned}
$$
이다. (2)에 의해 오른쪽의 두 성분은 각각 자유 계수가 $M$, $M'$의 자유 계수인 자유 가군이고, 자유 계수의 (4)의 (iii)에 의해 오른쪽은 자유 계수가 그 합인 자유 가군이다. 자유 계수의 (4)의 (ii)에 의해 왼쪽의 자유 계수도 그 합이다.

**(7)의 증명.** 꼬임 부분가군의 (6)의 (iv)에 의해 $M$은 꼬임 없고, (1)에 의해 자유 가군이다. (2)에 의해 $M$의 자유 계수는 자유 가군 $M$의 자유 계수이고, 자유 계수의 (4)의 (iv)에 의해 그것은 $\dim_D M$이다.
:::

## 예시와 반례

:::example[ℤ ⊕ ℤ를 (7, 11)이 생성하는 부분가군으로 나눈 몫]
$\mathbb{Z}$-가군 $M = (\mathbb{Z} \oplus \mathbb{Z})/\mathbb{Z}(7, 11)$은 $2 \times 1$ 행렬 $A = \begin{pmatrix} 7 \\ 11 \end{pmatrix}$의 여핵 $\operatorname{Coker} A$입니다. 행 연산으로 성분의 유클리드 호제법을 따라가면
$$
\begin{aligned}
&\begin{pmatrix} 7 \\ 11 \end{pmatrix} \to \begin{pmatrix} 7 \\ 4 \end{pmatrix} \to \begin{pmatrix} 3 \\ 4 \end{pmatrix} \\
&\quad \to \begin{pmatrix} 3 \\ 1 \end{pmatrix} \to \begin{pmatrix} 0 \\ 1 \end{pmatrix} \to \begin{pmatrix} 1 \\ 0 \end{pmatrix}
\end{aligned}
$$
이 되어 스미스 표준형은 영이 아닌 대각성분이 $1$ 하나인 행렬입니다. $1$은 가역원이므로 구조 정리(불변 인자 꼴)의 (1)에서 $t = p = 1$, $s = 0$, $r = 2 - 1 = 1$이고 $M \cong \mathbb{Z}$입니다. 그래서 $M$은 자유 계수 $1$인 자유 가군이고, (1)에 의해 꼬임 없습니다.

생성원으로 보면 $(7, 11)$을 $0$으로 만들었는데 $7$과 $11$의 최대공약수가 $1$이라, 몫에 남는 것은 "$(7, 11)$ 방향에 대한 나머지" 하나뿐입니다. 실제로 각 $(x, y)$를 $11x - 7y$로 보내는 함수 $\mathbb{Z} \oplus \mathbb{Z} \to \mathbb{Z}$는 전사인 준동형이고($11 \cdot 2 - 7 \cdot 3 = 1$), 그 핵이 $\mathbb{Z}(7, 11)$입니다.
:::

:::counterexample[유한생성이 아닌 ℚ는 꼬임 없지만 자유 ℤ-가군이 아니다]
[[rational-numbers-field|유리수체]] $\mathbb{Q}$의 덧셈군을 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)로 $\mathbb{Z}$-가군으로 보면, $n \ne 0$이고 $q \ne 0$이면 $nq \ne 0$이므로 꼬임 없습니다. 그러나 자유 가군이 아닙니다. 자유 가군이라면 길이 $n$인 기저가 있고, 영가군이 아니므로 $n \ge 1$입니다. 기저의 첫째 항 $b_1 \ne 0$에 대하여 $b_1/2 \in \mathbb{Q}$를 기저로 $b_1/2 = c_1b_1 + \cdots + c_nb_n$으로 쓰면, $b_1 = 2c_1b_1 + \cdots + 2c_nb_n$이고 기저 표현이 하나뿐이므로 $2c_1 = 1$이 되어 $c_1 \in \mathbb{Z}$와 어긋납니다. 그래서 (1)은 유한생성 가정 없이는 성립하지 않습니다. 거꾸로 (1)을 쓰면, 꼬임 없고 자유 가군이 아닌 $\mathbb{Q}$는 유한생성 $\mathbb{Z}$-가군이 아니라는 것도 나옵니다.
:::

## 확인 질문

:::check[ℤ-가군 ℤ/6ℤ ⊕ ℤ ⊕ ℤ의 자유 계수와 꼬임 부분가군은 무엇인가?]
이 가군은 $\mathcal{Z}(6; 2)$이고, $6$은 $0$이 아니고 가역원이 아니므로 열 $6$과 $2$는 구조 정리의 조건을 만족합니다. (2)에 의해 자유 계수는 $2$이고, 구조 정리(불변 인자 꼴)의 (4)의 (i)에 의해 꼬임 부분가군은 뒤의 두 성분이 $0$인 원소 전체, 곧 $\mathbb{Z}/6\mathbb{Z}$와 동형인 부분가군입니다.
:::

:::check[영가군의 자유 계수는 무엇인가?]
영가군은 꼬임 가군이므로 (4)에 의해 자유 계수가 $0$입니다. 영가군은 자유 가군이기도 하므로 (2)에 의해 이것은 정역 위 자유 가군의 자유 계수의 (4)의 (i)의 값 $0$과 같습니다.
:::
