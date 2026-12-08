---
written_by: Claude
status: reviewed
sources:
  - ref: judson-abstract-algebra
    loc: "13.4절 Exercises, 연습문제 7 (p.166) — 문제 'n배로 모든 원소를 얻는 유한생성 아벨군'과 같은 종류(출처는 모든 원소의 위수가 유한한 유한생성 아벨군이 유한군임을 보이게 한다. 이 문제는 nG = G 에서 유한군임을 끌어낸다)"
  - ref: macdonald-modern-algebra
    loc: "Qualifying Exams 부록, June 2023 절의 Section II: Rings, Modules, and Linear Algebra 소절, Problem 6, source/main.ptx:23520–23554 — 문제 'ℤⁿ의 부분군으로 나눈 몫이 유한군일 조건'의 셋째 경우가 쓰는 사실(정사각 정수 행렬이 제시하는 아벨군이 무한군인 것은 정확히 행렬식이 0일 때)과 같은 내용"
  - ref: macdonald-modern-algebra
    loc: "Simple, Solvable, Sylow 장, Solvable Groups (*) 절의 Composition Series 소절, source/main.ptx:8734–8738 — 문제 '부분군과 몫군이 같은 두 아벨군'과 같은 발상(출처는 조성 인자의 목록이 군을 정하지 않는다는 것을 D_{2n} 과 ℤ/(2n) 으로 보인다)"
added: 2026-12-08
---

:::exercise[매개변수가 있는 관계로 주어진 아벨군]
$n$이 정수이고, 아벨군 $(G_n, +)$가 두 원소 $x$, $y$로 생성되며, $c_1x + c_2y = 0$인 $(c_1, c_2) \in \mathbb{Z}^2$ 전체가 $(n, 0)$과 $(2, 4)$의 정수 계수 일차결합 전체와 같다고 하자.

1. $n$이 홀수이면 $G_n \cong \mathbb{Z}_{4|n|}$임을 보여라.
2. $n$이 $0$이 아닌 짝수이면 $G_n \cong \mathbb{Z}_2 \times \mathbb{Z}_{2|n|}$이고, $G_n = \langle \{g\} \rangle$인 $g \in G_n$은 없음을 보여라.
3. $n = 0$이면 $G_n \cong \mathbb{Z}_2 \times \mathbb{Z}$이고 $G_n$은 유한군이 아님을 보여라.
:::

:::solution
$$
A = \begin{pmatrix} n & 2 \\ 0 & 4 \end{pmatrix} \in M_{2 \times 2}(\mathbb{Z})
$$
로 두면 열은 $(n, 0)$과 $(2, 4)$이고, 가정은 $\{c : c_1x + c_2y = 0\} = K_A$이다. [[presentations-of-abelian-groups|정수 행렬이 제시하는 아벨군]]의 (4)에 의해 $G_n \cong \operatorname{Coker} A$이고, 그 항목의 (1)–(3)이 $G_n$에 대해서도 성립한다. $\mathfrak{d}_k$는 [[minors-of-a-matrix|소행렬식과 소행렬식 아이디얼]]의 것이다.

*스미스 표준형.* 같은 항목의 (1)의 $S$, 곧 영이 아닌 대각성분 $d'_1, \dots, d'_t$가 모두 양수인 $A$의 스미스 표준형을 잡자. [[uniqueness-of-smith-normal-form|스미스 표준형의 유일성]]의 (1)에 의해 $\mathfrak{d}_1(A) = d'_1\mathbb{Z}$이고, $t = 2$이면 $\mathfrak{d}_2(A) = d'_1d'_2\mathbb{Z}$이다. 소행렬식과 소행렬식 아이디얼의 (4), (5)에 의해 $\mathfrak{d}_1(A)$는 $n$, $2$, $0$, $4$가 생성하는 아이디얼이고 $\mathfrak{d}_2(A) = (\det A)\mathbb{Z} = 4n\mathbb{Z}$이다. 양의 정수 $a$, $b$에서 $a\mathbb{Z} = b\mathbb{Z}$이면 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (1), (2)와 (9)의 (ii)에 의해 $a = \pm b$이고, 둘 다 양수이므로 $a = b$이다.

1. $n = 2k + 1$로 쓰면 $1 = n - k \cdot 2 \in \mathfrak{d}_1(A)$이므로 $\mathfrak{d}_1(A) = \mathbb{Z}$, 곧 $d'_1 = 1$이다. $\det A = 4n \ne 0$이므로 유일성의 (5)에 의해 $t = 2$이고, $d'_1d'_2\mathbb{Z} = 4n\mathbb{Z} = 4|n|\mathbb{Z}$에서 $d'_2 = 4|n|$이다. $|n| \ge 1$이므로 $4|n| \ge 2$이다. 같은 항목의 (1)의 기호로 $p = 1$, $s = 1$, $r = 2 - 2 = 0$, $d_1 = 4|n|$이고, 그 (1)의 (i)에 의해 $G_n \cong \mathbb{Z}_{4|n|}$이다.

2. 성분 $n$, $2$, $0$, $4$는 모두 $2\mathbb{Z}$에 속하고 $2$ 자신이 성분이므로 소행렬식과 소행렬식 아이디얼의 (3), (4)에 의해 $\mathfrak{d}_1(A) = 2\mathbb{Z}$, 곧 $d'_1 = 2$이다. $\det A = 4n \ne 0$이므로 $t = 2$이고 $d'_1d'_2 = 4|n|$에서 정역의 소거로 $d'_2 = 2|n|$이다. $|n| \ge 2$이므로 $2|n| \ge 4$이다. 따라서 $p = 0$, $s = 2$, $r = 0$, $d_1 = 2$, $d_2 = 2|n|$이고 $G_n \cong \mathbb{Z}_2 \times \mathbb{Z}_{2|n|}$이다. 또 같은 항목의 (1)의 (ii)에 의해 $2, 2|n|$은 모든 항이 $2$ 이상인 $G_n$의 불변 인자의 열이고 자유 계수는 $0$이다.

   *한 원소로 생성되지 않는다.* $G_n = \langle \{g\} \rangle$이라 하자. [[finitely-generated-abelian-group|유한생성 아벨군]]의 (1)의 (ii)에 의해 길이 $1$인 열 $g$가 $\mathbb{Z}$-가군 $G_n$을 생성한다. [[structure-theorem-invariant-factor-form|유한생성 가군의 구조 정리(불변 인자 꼴)]]의 (3)과 (7)에 의해 모든 항이 $2$ 이상이고 구조 정리의 조건을 만족하며 $s' + r' \le 1$인 $d'$, $r'$로 $G_n \cong \mathcal{Z}(d'; r')$이다. 이 $s'$, $r'$, $d'$은 [[fundamental-theorem-of-finitely-generated-abelian-groups|유한생성 아벨군의 기본정리]]의 (3)의 (i), (ii)를 만족하고, $s = 2$, $r = 0$, $d = (2, 2|n|)$도 그렇다. 그 (3)의 유일성에 의해 $s' = 2$인데 $s' \le 1$이어서 모순이다.

3. $n = 0$이면 성분은 $0$, $2$, $0$, $4$이므로 2와 같이 $d'_1 = 2$이고, $\det A = 0$이므로 $\mathfrak{d}_2(A) = \{0\}$이다. 유일성의 (5)에 의해 $t < 2$이고, $A \ne O$이므로 [[smith-normal-form|스미스 표준형]]의 (6)에 의해 $t \ge 1$, 곧 $t = 1$이다. 따라서 $p = 0$, $s = 1$, $r = 2 - 1 = 1$, $d_1 = 2$이고, 정수 행렬이 제시하는 아벨군의 (1)의 (i)에 의해 $G_0 \cong \mathcal{Z}(2; 1)$이다. 기본정리의 (1)에 의해 $\mathcal{Z}(2; 1) \cong \mathbb{Z}_2 \times \mathbb{Z}$이다. $t = 1 \ne 2 = m$이므로 (1)의 (iii)에 의해 $G_0$은 유한군이 아니다.
:::

:::exercise[ℤ × ℤ₁₂에서 꼬임 부분의 짝]
$G = \mathbb{Z} \times \mathbb{Z}_{12}$([[external-direct-product|두 군의 직곱]], 덧셈 표기)라 하자. $G_{\mathrm{tor}}$는 [[finitely-generated-abelian-group|유한생성 아벨군]]의 (2)의 것, 곧 위수가 유한한 $G$의 원소 전체이다.

1. $j \in \{0, 1, \dots, 11\}$마다 $F_j = \langle \{(1, [j])\} \rangle$로 두자. 각 $F_j$는 $\mathbb{Z}$와 동형이고 $G$는 $G_{\mathrm{tor}}$와 $F_j$의 내부 직곱임을 보이고, $F_0, \dots, F_{11}$이 서로 다름을 보여라.
2. $G$의 부분군 $F$에 대하여 $G$가 $G_{\mathrm{tor}}$와 $F$의 내부 직곱이면 $F$는 $F_0, \dots, F_{11}$ 가운데 하나임을 보여라.
:::

:::solution
$G_{\mathrm{tor}}$는 [[finitely-generated-abelian-group|유한생성 아벨군]]의 (2)에 의해 위수가 유한한 원소 전체이고, 원소의 위수는 [[order-of-an-element|원소의 위수]]의 것이다. 두 군의 직곱의 (2)를 덧셈으로 읽으면 정수 $c$에서 $c \cdot (k, u) = (ck, c \cdot u)$이고, [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)의 (iv)에 의해 $\mathbb{Z}_{12}$에서 $c \cdot [a] = [ca]$이다.

*꼬임 부분.* $(k, u)$의 위수가 유한하면 원소의 위수의 (7)에 의해 $c \cdot (k, u) = 0$인 자연수 $c$가 있고, 첫째 성분에서 $ck = 0$, $c \ne 0$이므로 $k = 0$이다. 거꾸로 $u = [a]$이면 $12 \cdot (0, u) = (0, [12a]) = (0, [0])$이므로 $(0, u)$의 위수는 유한하다. 따라서 $G_{\mathrm{tor}} = \{0\} \times \mathbb{Z}_{12}$이다.

1. *$F_j$.* [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (3)에 의해 $F_j = \langle (1, [j]) \rangle$이고, [[cyclic-subgroup|순환 부분군]]의 정의에 의해 $F_j = \{c \cdot (1, [j]) : c \in \mathbb{Z}\} = \{(c, [cj]) : c \in \mathbb{Z}\}$이다. 각 정수 $c$를 $(c, [cj])$로 보내는 함수 $\mathbb{Z} \to F_j$는 $(c + c', [(c + c')j]) = (c, [cj]) + (c', [c'j])$이므로 준동형이고, 첫째 성분이 $c$이므로 단사이며, 위 식에 의해 전사이다. 따라서 $F_j \cong \mathbb{Z}$이다.

   *내부 직곱.* $(c, [cj]) \in G_{\mathrm{tor}}$이면 꼬임 부분의 계산에 의해 $c = 0$이므로 그 원소는 $(0, [0])$이다. 곧 $F_j \cap G_{\mathrm{tor}} = \{0\}$이다. 또 $(k, [a]) \in G$는
   $$
   \begin{aligned}
   (k, [a]) &= (k, [kj]) \\
   &\quad + (0, [a - kj])
   \end{aligned}
   $$
   이므로 $F_j + G_{\mathrm{tor}} = G$이다. $G$는 아벨군이므로 [[internal-direct-product|내부 직곱]]의 (6)에 의해 $G$는 $G_{\mathrm{tor}}$와 $F_j$의 내부 직곱이다.

   *서로 다르다.* $0 \le j, j' \le 11$이고 $F_j = F_{j'}$이면 $(1, [j]) \in F_{j'}$이므로 $(1, [j]) = (c, [cj'])$인 $c$가 있고, $c = 1$이므로 $[j] = [j']$이다. $12 \mid j - j'$이고 $|j - j'| \le 11$이므로 $j = j'$이다.

2. $G$가 $G_{\mathrm{tor}}$와 $F$의 내부 직곱이면 내부 직곱의 (6)에 의해 $F \cap G_{\mathrm{tor}} = \{0\}$이고 $F + G_{\mathrm{tor}} = G$이다. 그러면 $(1, [0]) = f + (0, u)$인 $f \in F$와 $u \in \mathbb{Z}_{12}$가 있고, $f = (1, -u)$이다. $-u = [j]$인 $j \in \{0, \dots, 11\}$을 잡으면 $(1, [j]) \in F$이고 $F_j \subseteq F$이다. 거꾸로 $(k, v) \in F$이면
   $$
   \begin{aligned}
   &(k, v) - k \cdot (1, [j]) \\
   &\quad = (0, v - [kj])
   \end{aligned}
   $$
   는 $F$의 원소이면서 $G_{\mathrm{tor}}$의 원소이므로 $0$이다. 곧 $(k, v) = k \cdot (1, [j]) \in F_j$이다. 따라서 $F = F_j$이다.

   [[fundamental-theorem-of-finitely-generated-abelian-groups|유한생성 아벨군의 기본정리]]의 (6)은 $G_{\mathrm{tor}}$와 짝을 이루는 $F$가 있다고 말하지만, 이 $G$에서는 그런 $F$가 정확히 $12$개이다.
:::

:::exercise[n배로 모든 원소를 얻는 유한생성 아벨군]
$n \ge 2$인 정수 $n$과 [[finitely-generated-abelian-group|유한생성 아벨군]] $G$에 대하여, 모든 $g \in G$에서 $g = n \cdot h$인 $h \in G$가 있다고 하자.

1. $G$는 유한군이고, $n$을 나누는 소수는 $|G|$를 나누지 않음을 보여라.
2. $G$가 유한생성이라는 가정을 뺄 수 없음을 덧셈군 $\mathbb{Q}$로 보여라.
3. $n \ge 2$라는 가정을 뺄 수 없음을 $n = 1$, $G = \mathbb{Z}$로 보여라.
:::

:::solution
$G$를 $\mathbb{Z}$-가군으로 본다. $\beta_{p,k}$는 [[counting-invariants-of-modules|가군의 셈 불변량]]의 것이다.

1. *소수 하나에서.* $p$가 $n$을 나누는 소수라 하고 $n = pn'$으로 쓰자. [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (9)의 (iii)에 의해 $p$는 $\mathbb{Z}$의 기약원이다. $g \in G$이면 가정에서 $g = n \cdot h = p \cdot (n' \cdot h)$이므로 $g \in pG$이다. 곧 $pG = G$이고, [[quotient-module|몫가군]]의 (2)에 의해 몫가군 $G/pG$의 모든 원소 $g + pG$는 영원 $pG$이다. 따라서 $G/pG$는 영가군이고, [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해
   $$
   \beta_{p,1}(G) = \dim_{\mathbb{Z}/p\mathbb{Z}}(G/pG) = 0
   $$
   이다.

   *기본 인자 꼴.* [[fundamental-theorem-of-finitely-generated-abelian-groups|유한생성 아벨군의 기본정리]]의 (4)의 $m$, $r$, $p_1, \dots, p_m$, $e_1, \dots, e_m$을 잡자. 그 식에서 $k = 1$로 두면
   $$
   \begin{aligned}
   &|\{i \le m : p_i = p\}| \\
   &\quad = \beta_{p,1}(G) - r = -r
   \end{aligned}
   $$
   이다. 왼쪽은 $0$ 이상이고 $r \ge 0$이므로 $r = 0$이고, $p_i = p$인 $i$는 없다. $r = 0$이므로 기본정리의 (2)에 의해 $G \cong \mathcal{Z}(c; 0)$은 유한집합이고 $|G| = c_1 \cdots c_m = p_1^{e_1} \cdots p_m^{e_m}$이다($m = 0$이면 $|G| = 1$이다).

   *소수가 나누지 않는다.* $p \mid |G|$라 하자. [[euclids-lemma|유클리드 보조정리]]의 (2)에 의해 $p$는 어떤 $p_i$를 나누고, $p_i$는 소수이므로 양의 약수가 $1$과 $p_i$뿐이며 $p \ne 1$이므로 $p = p_i$이다. 이것은 $p_i = p$인 $i$가 없다는 것과 어긋난다. $m = 0$이면 $|G| = 1$이고 $p \nmid 1$이다.

2. [[rational-numbers-field|유리수체]]의 (1)에 의해 $\mathbb{Q}$는 체이므로 $q \in \mathbb{Q}$이면 $q = n \cdot \frac{q}{n}$이다(같은 항목의 (5)에 의해 정수배는 곱이다). 그런데 모든 자연수 $k$가 $\mathbb{Q}$에 속하므로 $\mathbb{Q}$는 유한군이 아니다. 1의 결론이 깨지므로, 1에 의해 덧셈군 $\mathbb{Q}$는 유한생성 아벨군이 아니다.

3. $n = 1$이면 모든 $g$에서 $g = 1 \cdot g$이므로 가정이 언제나 성립한다. 그런데 $\mathbb{Z}$는 유한생성 아벨군이고([[finitely-generated-abelian-group|유한생성 아벨군]]의 (3)의 (ii)) 유한군이 아니다.
:::

:::exercise[ℤⁿ의 부분군으로 나눈 몫이 유한군일 조건]
$n$이 자연수이고 $H$가 덧셈군 $\mathbb{Z}^n$의 부분군이라 하자. 몫군 $\mathbb{Z}^n/H$가 유한군인 것은 정확히 $H \cong \mathbb{Z}^n$일 때임을 보여라. 또 그때 $|\mathbb{Z}^n/H| = |\det A|$인 $A \in M_{n \times n}(\mathbb{Z})$를 $H$로 만들어라.
:::

:::solution
[[subgroups-of-finitely-generated-abelian-groups|유한생성 아벨군의 부분군]]의 (2)에 의해 $H \cong \mathbb{Z}^k$인 $0 \le k \le n$이 있고, 이 $k$는 $H$로 하나로 정해진다. 따라서 "$H \cong \mathbb{Z}^n$"은 "$k = n$"과 같다. 행렬과 $K_A$, $\operatorname{Coker} A$는 [[presentations-of-abelian-groups|정수 행렬이 제시하는 아벨군]]의 것이다.

*$k = 0$.* $H = \{0\}$이다. $\mathbb{Z}^n$의 서로 다른 두 원소 $x$, $x'$에서 $x - x' \notin H$이므로 $x + H \ne x' + H$이고, $\mathbb{Z}^n$은 첫째 성분이 $c$이고 나머지가 $0$인 원소를 정수 $c$마다 가지므로 유한집합이 아니다. 따라서 $\mathbb{Z}^n/H$는 유한군이 아니다.

*$k \ge 1$일 때의 행렬.* 동형사상 $\psi : \mathbb{Z}^k \to H$를 잡고, $j$번째 열이 $\psi(e_j)$인 $A \in M_{n \times k}(\mathbb{Z})$를 만들자. [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (1)에 의해 $x \in \mathbb{Z}^k$이면
$$
Ax = \sum_{j=1}^{k} x_j \psi(e_j) = \psi(x)
$$
이다. $\psi$가 전사이므로 $K_A = \operatorname{span}_{\mathbb{Z}}(\psi(e_1), \dots, \psi(e_k)) = H$이고, $\mathbb{Z}^n/H = \operatorname{Coker} A$이다.

*$1 \le k < n$.* 정수 행렬이 제시하는 아벨군의 (2)에 의해 $\operatorname{Coker} A$는 유한군이 아니다.

*$k = n$.* $A$는 정사각행렬이다. $\det A = 0$이라 하자. [[invertible-matrix-over-euclidean-domain-is-product-of-elementary|유클리드 정역 위의 가역행렬은 기본행렬의 곱]]의 (5)에 의해 $A$의 스미스 표준형 $S$와 기본행렬의 곱 $P$, $Q$로 $S = PAQ$이고, 같은 항목의 (1)에 의해 $P$, $Q$는 가역이다. [[uniqueness-of-smith-normal-form|스미스 표준형의 유일성]]의 (5)에 의해 $S$의 영이 아닌 대각성분의 개수는 $n$보다 작으므로 $S$의 $n$번째 열은 영벡터이고, 환 위의 행렬의 곱과 전치의 (1)에 의해 $Se_n = 0$이다. 같은 항목의 (3), (4)에 의해
$$
\begin{aligned}
A(Qe_n) &= P^{-1}(PAQ)e_n \\
&= P^{-1}0 = 0
\end{aligned}
$$
이고, $Q^{-1}(Qe_n) = e_n \ne 0$이므로 $Qe_n \ne 0$이다. 그러면 $\psi(Qe_n) = A(Qe_n) = 0 = \psi(0)$이어서 $\psi$가 단사라는 것과 어긋난다. 따라서 $\det A \ne 0$이고, 정수 행렬이 제시하는 아벨군의 (3)에 의해 $\mathbb{Z}^n/H = \operatorname{Coker} A$는 유한군이며 $|\mathbb{Z}^n/H| = |\det A|$이다.

세 경우를 모으면 $\mathbb{Z}^n/H$가 유한군인 것은 정확히 $k = n$, 곧 $H \cong \mathbb{Z}^n$일 때이다. 그때의 $A$는 $H$의 동형사상 $\psi : \mathbb{Z}^n \to H$로 $\psi(e_1), \dots, \psi(e_n)$을 열로 늘어놓은 행렬이다.
:::

:::exercise[부분군과 몫군이 같은 두 아벨군]
$G = \mathbb{Z}$, $H = 2\mathbb{Z}$, $G' = \mathbb{Z} \times \mathbb{Z}_2$, $H' = \mathbb{Z} \times \{[0]\}$이라 하자. $H \cong H'$이고 $G/H \cong G'/H'$이지만 $G \not\cong G'$임을 보여라.
:::

:::solution
직곱과 사영 $p_2$는 [[external-direct-product|두 군의 직곱]]의 것이다.

*$H \cong H'$.* 각 정수 $c$를 $2c$로 보내는 함수 $\mathbb{Z} \to 2\mathbb{Z}$는 준동형이고, $2c = 2c'$이면 $c = c'$이므로 단사이며, $2\mathbb{Z}$의 정의에 의해 전사이다. 따라서 $H \cong \mathbb{Z}$이다. 두 군의 직곱의 (4)의 (iii)에 의해 $H' = \mathbb{Z} \times \{[0]\} \cong \mathbb{Z}$이다. [[group-isomorphism|군의 동형]]의 (2)에 의해 $H \cong H'$이다.

*$G/H \cong G'/H'$.* [[first-isomorphism-theorem|제1 동형 정리]]의 (4)의 (ii)에 의해 $\mathbb{Z}/2\mathbb{Z} \cong \mathbb{Z}_2$이다. 두 군의 직곱의 (4)의 (i)에 의해 $p_2 : \mathbb{Z} \times \mathbb{Z}_2 \to \mathbb{Z}_2$는 전사인 준동형이고 $\operatorname{Ker} p_2 = \mathbb{Z} \times \{[0]\} = H'$이므로, 제1 동형 정리의 (3)에 의해 $G'/H' \cong \mathbb{Z}_2$이다. 군의 동형의 (2)에 의해 $G/H \cong G'/H'$이다.

*$G \not\cong G'$.* 동형사상 $\varphi : \mathbb{Z} \to \mathbb{Z} \times \mathbb{Z}_2$가 있다고 하자. 군의 동형의 (1)에 의해 $\varphi^{-1}$도 동형사상이고, $a = \varphi^{-1}(0, [1])$로 두면 $(0, [1]) \ne (0, [0])$이므로 $a \ne 0$이다. 그런데 $(0, [1]) + (0, [1]) = (0, [2]) = (0, [0])$이므로
$$
\begin{aligned}
a + a &= \varphi^{-1}\bigl((0, [1]) + (0, [1])\bigr) \\
&= \varphi^{-1}(0, [0]) = 0
\end{aligned}
$$
이고, 정수에서 $2a = 0$이면 $a = 0$이어서 어긋난다. 따라서 $G \not\cong G'$이다.

곧 유한생성 아벨군에서도 부분군 $H$와 몫군 $G/H$의 동형류만으로는 $G$의 동형류가 정해지지 않는다.
:::
