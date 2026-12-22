---
title: 부흐베르거 알고리즘
title_en: Buchberger's Algorithm
aliases: [Buchberger algorithm, 그뢰브너 기저 구하기, 그뢰브너 기저 계산법]
kind: method
field: ring-theory
msc: ["13P10"]
level: undergrad
summary: 체 위의 여러 변수 다항식 유한 개가 주어졌을 때 그것들이 생성한 아이디얼의 그뢰브너 기저를 구하는 절차를 적는다. S-다항식의 나머지가 0이 아니면 열에 덧붙이는 일을 되풀이한다. 유한 번에 멈춘다는 것을 딕슨 보조정리의 결과로 보이고, 축소 그뢰브너 기저를 얻는 정리 단계와 한 변수에서의 최대공약원을 다룬다.
requires: [field, ideal-generated-by-finitely-many-elements, recursion-theorem, polynomial-ring, greatest-common-divisor-in-a-pid, exponent-vectors, polynomial-ring-in-several-variables, separating-one-indeterminate, dickson-lemma, upward-closed-sets-of-exponents, monomial-order, standard-monomial-orders, leading-exponent, multivariate-division, normal-form-modulo-an-ideal, groebner-basis, reduced-groebner-basis, s-polynomial, buchberger-criterion, buchberger-product-criterion]
sources:
  - ref: bigatti-et-al-solving-polynomial-systems
    loc: "1.2 Polynomial Division and Polynomial Reduction, Proposition 1.17, Theorem 1.18 (p.11), Algorithm 3 (p.12); 1.3 Buchberger's Algorithm, Algorithm 4와 그 뒤의 문단 (pp.16–17), Example 1.23 (p.17)"
    checked: original
    note: "출처의 알고리즘은 아직 보지 않은 쌍의 목록에서 하나를 골라 지우고, 나머지가 0 이 아니면 열에 덧붙이며 새 쌍을 목록에 넣는다. 쌍을 고르는 차례는 정하지 않는다. 이 항목은 차례를 정했다. 한 번 본 쌍을 다시 보지 않는 까닭은 (5)에 있다. 출처는 끝나는 까닭을 선두 단항식의 아이디얼이 진짜로 커지는 열이 환이 뇌터라서 끝없이 이어지지 않는다는 것으로 설명한다. 이 항목은 지수의 집합으로 같은 일을 한다. Example 1.23 은 덧붙인 원소의 선두항이 앞 원소의 선두항을 나누면 앞 원소를 버리는 예이다. Algorithm 3 은 다항식의 열을 서로로 나눈 나머지로 거듭 바꾸고 끝에 선두계수를 1 로 만드는 절차이고, Theorem 1.18 은 그래도 생성하는 아이디얼이 그대로라는 것을 포함한다. (6)의 두 단계와 목적이 같다."
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "6.3.2 The case of arbitrary ideals, Theorem 6.3.13 (pp.502–503), Example 6.3.14 (p.503), Example 6.3.15 (pp.503–504), Exercise 6.3.4, Exercise 6.3.5, Exercise 6.3.6 (p.504)"
    checked: original
    note: "Theorem 6.3.13 은 체 위에서 이 절차가 유한 번에 끝나고 그뢰브너 기저를 준다는 진술이고, 증명은 다른 책을 가리킨다. 입력은 영이 아닌 다항식의 열이다. 출처는 쌍을 다루는 차례에 따라 다른 그뢰브너 기저가 나올 수 있다고 적는다. 두 예는 부정원이 셋인 계산이다. Exercise 6.3.4 부터 6.3.6 은 부정원이 셋인 아이디얼의 그뢰브너 기저를 구하게 하는 문제로, 예시들과 같은 종류의 계산이다."
  - ref: zhang-multiloop-integral-reduction
    loc: "2.4.2 Gröbner basis, One-variable case, Example 2.12 의 둘째 점 (p.26), Algorithm 1 (p.27); 2.4 Elementary computational algebraic geometry methods, Buchberger's Algorithm, Algorithm 3 (p.30), Proposition 2.20의 증명 (p.31), Example 2.21 (pp.32–33), 그 뒤의 셋째 비고 (p.33)"
    checked: original
    note: "Algorithm 3 은 쌍의 줄을 앞에서부터 처리하고 새 쌍을 줄 끝에 붙인다. Proposition 2.20 의 증명은 그뢰브너 기저에서 선두항이 다른 것으로 나누어지는 원소를 버리고, 남은 것을 서로로 나눈 나머지로 바꾸고, 선두계수를 1 로 만드는 절차를 적는다. (6)이 같은 목적의 절차이다. Example 2.21 은 x³ − 2xy, x² y − 2y² + x 에서 시작해 축소 그뢰브너 기저 x², xy, y² − x/2 까지 가는 계산이다. 셋째 비고는 입력이 모두 일차식이면 결과가 선형대수의 사다리꼴이라는 것이고, 확인 질문 '일차식 $X + Y - 1$, $X - Y$에 이 절차를 쓰면 무엇을 하게 되는가?'가 그 예이다. Example 2.12 의 둘째 점은 한 변수의 두 다항식 x³ − x² + 3x − 3, x² − 3x + 2 로 생성한 아이디얼의 생성원 x − 1 을 유클리드 호제법으로 구한다. (7)과 예시 '한 변수에서 최대공약원 구하기'가 같은 상황이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 0$은 정수, $F$는 [[field|체]]이고 $P = F[X_1, \dots, X_n]$은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이다. $\mathbb{Z}_{\ge 0}^n$ 위의 [[monomial-order|단항식 순서]] $\preceq$를 하나 정해 두고, $\operatorname{lead}$와 $\operatorname{lc}$([[leading-exponent|선두 지수와 선두계수]]), $\operatorname{rem}_G$([[multivariate-division|여러 다항식으로 나누는 나눗셈]]), $\operatorname{Spol}$([[s-polynomial|S-다항식]]), [[groebner-basis|그뢰브너 기저]]는 모두 이 순서에 관한 것으로 한다. $\le$는 [[exponent-vectors|지수 벡터]]의 성분별 순서이다.

$t \ge 0$은 정수이고 $f_1, \dots, f_t \in P$이며 $I = f_1P + \cdots + f_tP$라 하자. $f_m$ 가운데 $0$이 있어도 된다. $I$의 그뢰브너 기저는 다음 절차로 구한다. 이 절차를 **부흐베르거 알고리즘**(Buchberger's algorithm)이라 한다.

1. (시작) $f_1, \dots, f_t$에서 $0$을 지우고 남은 것을 차례대로 늘어놓은 열을 $G$로 둔다. 남은 것이 없으면 $G$는 빈 열이다.
2. (쌍 보기) $G = (g_1, \dots, g_s)$의 쌍 $(i, j)$, $1 \le i < j \le s$를, $j$가 작은 것부터, $j$가 같으면 $i$가 작은 것부터 차례로 보며 $r = \operatorname{rem}_G(\operatorname{Spol}(g_i, g_j))$를 구한다.
3. (덧붙이기) $r \ne 0$인 쌍을 처음 만나면 $r$을 $G$의 맨 끝에 덧붙인 길이 $s + 1$인 열로 $G$를 바꾸고 2로 돌아간다. 모든 쌍에서 $r = 0$이면 멈춘다.

이 절차에 대하여 다음이 성립한다.

4. (끝남과 결과) 어떤 $f_1, \dots, f_t$에서 시작해도 3에서 덧붙이는 일은 유한 번뿐이고 절차는 멈춘다. 절차의 모든 순간에 $G$는 $I$의 영이 아닌 원소의 열이고 $I$를 생성하며, 멈췄을 때의 $G$는 $I$의 그뢰브너 기저이다. 1의 열은 $G$의 앞부분에 그대로 남아 있다.
5. (건너뛰어도 되는 쌍) $G = (g_1, \dots, g_s)$가 $P$의 영이 아닌 원소의 열이고 $h \in P$, $h \ne 0$이며 $G^+ = (g_1, \dots, g_s, h)$라 하자.
   - (i) $f \in P$이고 $\operatorname{rem}_G(f) = 0$이면 $\operatorname{rem}_{G^+}(f) = 0$이다.
   - (ii) $f \in P$이고 $\operatorname{rem}_G(f) \ne 0$이며, $0$이 아닌 $a \in F$에 대하여 $h = a \operatorname{rem}_G(f)$이면 $\operatorname{rem}_{G^+}(f) = 0$이다.
   - (iii) 따라서 3에서 2로 돌아간 뒤에는 이미 본 쌍을 다시 보지 않고 그다음 쌍부터 보아도 결과가 같다.
   - (iv) 선두 지수가 [[buchberger-product-criterion|서로소]]인 쌍을 보지 않고 건너뛰고, 3에서 $r$ 대신 $r$에 $0$이 아닌 상수를 곱한 것을 덧붙여도 4가 성립한다. 이때 얻는 그뢰브너 기저는 원래 절차의 것과 다를 수 있다.
6. (축소 그뢰브너 기저) $G = (g_1, \dots, g_s)$가 $I$의 그뢰브너 기저라 하자. 다음 두 단계로 얻는 열은 $I$의 [[reduced-groebner-basis|축소 그뢰브너 기저]]이다.
   - (버리기) $\operatorname{lead}(g_j) \le \operatorname{lead}(g_i)$인 모든 $j$에서 $\operatorname{lead}(g_j) = \operatorname{lead}(g_i)$이고 $i \le j$인 번호 $i$의 $g_i$만 남긴 열을 $G'$이라 한다. 곧 선두 지수가 다른 것의 선두 지수 위에 있으면 버리고, 선두 지수가 같은 것들에서는 번호가 가장 작은 것만 남긴다.
   - (꼬리 줄이기) $G'$의 항 $g$마다 $\mu = \operatorname{lead}(g)$로 두고 $g$를 $X^\mu + \operatorname{rem}_{G'}(\operatorname{lc}(g)^{-1} g - X^\mu)$로 바꾼다.
7. (한 변수) $n = 1$이고 $u, v \in F[X]$가 둘 다 $0$은 아니라 하자. [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (4)의 (i)의 동형사상 $F[X] \to F[X_1]$에 의한 $u$, $v$의 상을 $f_1$, $f_2$라 하자. $I = f_1P + f_2P$의 축소 그뢰브너 기저의 원소는 하나이고, 그것은 $u$와 $v$의 [[greatest-common-divisor-in-a-pid|최대공약원]]인 모닉 다항식의 상이다.
:::

:::english
Let $n \ge 0$ be an integer, $F$ a field and $P = F[X_1, \dots, X_n]$ the polynomial ring in several variables. Fix a monomial order $\preceq$ on $\mathbb{Z}_{\ge 0}^n$; $\operatorname{lead}$, $\operatorname{lc}$, the remainder $\operatorname{rem}_G$, the S-polynomial $\operatorname{Spol}$ and Gröbner bases are all taken with respect to this order. The relation $\le$ is the componentwise order on exponent vectors.

Let $t \ge 0$ be an integer, $f_1, \dots, f_t \in P$ and $I = f_1P + \cdots + f_tP$. Some of the $f_m$ may be $0$. A Gröbner basis of $I$ is found by the following procedure, called **Buchberger's algorithm**.

1. (Start) Delete the zeros from $f_1, \dots, f_t$ and let $G$ be the sequence of the remaining ones in their order. If nothing remains, $G$ is the empty sequence.
2. (Look at the pairs) Go through the pairs $(i, j)$, $1 \le i < j \le s$, of $G = (g_1, \dots, g_s)$ in order of increasing $j$ and, for equal $j$, of increasing $i$, and compute $r = \operatorname{rem}_G(\operatorname{Spol}(g_i, g_j))$.
3. (Append) At the first pair with $r \ne 0$, replace $G$ by the sequence of length $s + 1$ obtained by appending $r$ at the end, and go back to step 2. If $r = 0$ for all pairs, stop.

The following hold for this procedure.

4. (Termination and result) Whatever $f_1, \dots, f_t$ are, step 3 appends only finitely many times and the procedure stops. At every moment $G$ is a sequence of nonzero elements of $I$ that generates $I$, and the sequence $G$ at the end is a Gröbner basis of $I$. The sequence of step 1 remains unchanged as the initial part of $G$.
5. (Pairs that may be skipped) Let $G = (g_1, \dots, g_s)$ be a sequence of nonzero elements of $P$, let $h \in P$, $h \ne 0$, and put $G^+ = (g_1, \dots, g_s, h)$.
   - (i) If $f \in P$ and $\operatorname{rem}_G(f) = 0$, then $\operatorname{rem}_{G^+}(f) = 0$.
   - (ii) If $f \in P$, $\operatorname{rem}_G(f) \ne 0$ and $h = a \operatorname{rem}_G(f)$ for a nonzero $a \in F$, then $\operatorname{rem}_{G^+}(f) = 0$.
   - (iii) Hence, after returning from step 3 to step 2, one may continue with the next pair instead of looking again at the pairs already seen, and the result is the same.
   - (iv) Statement 4 remains true if pairs with coprime leading exponents are skipped, and if in step 3 a nonzero constant multiple of $r$ is appended instead of $r$. The Gröbner basis obtained may then differ from that of the original procedure.
6. (Reduced Gröbner basis) Let $G = (g_1, \dots, g_s)$ be a Gröbner basis of $I$. The sequence obtained by the following two steps is a reduced Gröbner basis of $I$.
   - (Discard) Let $G'$ be the sequence of those $g_i$ for which every $j$ with $\operatorname{lead}(g_j) \le \operatorname{lead}(g_i)$ satisfies $\operatorname{lead}(g_j) = \operatorname{lead}(g_i)$ and $i \le j$. That is, discard an element whose leading exponent lies above a different leading exponent, and among elements with the same leading exponent keep only the one with the smallest index.
   - (Reduce the tails) For each term $g$ of $G'$ put $\mu = \operatorname{lead}(g)$ and replace $g$ by $X^\mu + \operatorname{rem}_{G'}(\operatorname{lc}(g)^{-1} g - X^\mu)$.
7. (One variable) Let $n = 1$ and let $u, v \in F[X]$ be not both $0$. Let $f_1$, $f_2$ be the images of $u$, $v$ under the isomorphism $F[X] \to F[X_1]$ of the entry on separating one indeterminate. The reduced Gröbner basis of $I = f_1P + f_2P$ has exactly one element, namely the image of the monic polynomial that is a greatest common divisor of $u$ and $v$.
:::

## 직관

[[buchberger-criterion|부흐베르거 판정]]은 그뢰브너 기저가 아닌 까닭까지 알려 줍니다. 나머지가 $0$이 아닌 S-다항식이 있으면, 그 나머지 $r$은 아이디얼에 속하면서 지금의 열로는 선두항을 지울 수 없는 다항식입니다. 그렇다면 $r$을 열에 넣으면 됩니다. 아이디얼은 변하지 않고, 지울 수 있는 지수는 늘어납니다.

$r$을 넣으면 새 쌍이 생기고, 새 쌍에서 또 나머지가 나올 수 있습니다. 이 일이 끝없이 이어지지 않는 까닭은 지수의 그림에 있습니다. 지금까지의 선두 지수들의 위에 있는 지수를 모두 칠해 두면, 새로 넣는 $r$의 선두 지수는 늘 칠해지지 않은 칸입니다. 그래서 넣을 때마다 칠한 부분이 진짜로 넓어집니다. 위로 닫힌 집합이 끝없이 넓어지는 열은 없으므로 언젠가 멈춥니다.

변수가 하나이면 이 절차는 유클리드 호제법과 같은 종류의 일을 합니다. S-다항식과 그 나머지를 구할 때 차수가 높은 쪽을 낮은 쪽으로 지우고, 둘 다 $0$이 아닌 두 식에서 시작해 마지막에 버리기를 하면 최대공약원 하나만 남습니다. 식이 모두 일차이면 일차 연립방정식의 소거법과 같은 종류의 일을 합니다.

멈춘 뒤의 열에는 대개 군더더기가 있습니다. 처음의 $f_m$들도 그대로 남아 있습니다. (6)의 두 단계로 정리하면 순서를 정했을 때 하나뿐인 축소 그뢰브너 기저가 나옵니다.

## 왜 올바른가

“나눗셈 (3)”처럼 쓴 것은 [[multivariate-division|여러 다항식으로 나누는 나눗셈]]의 번호이고, $\Delta_0, \dots, \Delta_s$도 거기의 것입니다.

**절차를 함수로 적기.** $P$의 영이 아닌 원소의 유한 열(빈 열 포함) 전체의 집합을 $\mathcal{G}$라 합시다. $G = (g_1, \dots, g_s) \in \mathcal{G}$에 대하여 $\operatorname{next}(G) \in \mathcal{G}$를 이렇게 정합니다. $\operatorname{rem}_G(\operatorname{Spol}(g_i, g_j)) \ne 0$인 쌍 $i < j$가 있으면, 그런 쌍 가운데 $j$가 가장 작고, 그 가운데 $i$가 가장 작은 쌍의 나머지를 끝에 덧붙인 열을 $\operatorname{next}(G)$라 합니다. 그런 쌍이 없으면 $\operatorname{next}(G) = G$입니다. 나머지는 하나로 정해지고 쌍도 하나로 정해지므로 $\operatorname{next} : \mathcal{G} \to \mathcal{G}$는 함수입니다. 1의 열을 $G^{(1)}$이라 하고 $G^{(m+1)} = \operatorname{next}(G^{(m)})$으로 두면, [[recursion-theorem|재귀 정리]]에 의해 열 $G^{(1)}, G^{(2)}, \dots$이 정해집니다. 2와 3을 한 번 하는 것이 $\operatorname{next}$를 한 번 적용하는 것이고, 절차가 멈춘다는 것은 $\operatorname{next}(G^{(m)}) = G^{(m)}$인 $m$이 있다는 뜻입니다.

**아이디얼은 변하지 않습니다.** $0$을 지워도 생성한 아이디얼은 같으므로 $G^{(1)}$은 $I$를 생성합니다. $G = (g_1, \dots, g_s)$가 $I$를 생성한다고 합시다. [[s-polynomial|S-다항식]]의 (2)에 의해 $S = \operatorname{Spol}(g_i, g_j) \in I$이고, 나눗셈 (5)의 (ii)에 의해 $S - \operatorname{rem}_G(S) \in I$이므로 $r = \operatorname{rem}_G(S) \in I$입니다. 따라서 $r$을 덧붙인 열도 [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (1)에 의해 $I$를 생성합니다. 덧붙이는 것은 늘 끝에 하므로 $G^{(1)}$은 앞부분에 그대로 있습니다.

**유한 번에 멈춥니다.** $G^{(m)}$의 항들의 선두 지수 전체의 집합을 $S_m$이라 하고, 어떤 $\alpha \in S_m$에 대하여 $\alpha \le \beta$인 $\beta$ 전체의 집합을 $U_m$이라 합시다. [[upward-closed-sets-of-exponents|위로 닫힌 지수 집합]]의 기호로 $U_m = S_m^{\uparrow}$이고, 그 (1)에 의해 $U_m$은 위로 닫혀 있습니다. 앞의 항이 그대로 남으므로 $U_m \subseteq U_{m+1}$입니다. $G^{(m+1)} \ne G^{(m)}$이면 덧붙인 $r = \operatorname{rem}_{G^{(m)}}(S)$는 $0$이 아니므로 $S \ne 0$이고, 나눗셈 (3)에 의해 $\operatorname{lead}(r) \in \Delta_0$입니다. $\Delta_0$은 $U_m$에 속하지 않는 지수 전체의 집합입니다. 그래서 $\operatorname{lead}(r)$은 $U_{m+1}$에는 속하고 $U_m$에는 속하지 않습니다. 곧 덧붙일 때마다 $U_m \ne U_{m+1}$입니다. 한편 위로 닫힌 지수 집합의 (3)에 의해 $m \ge N$인 모든 $m$에서 $U_m = U_N$인 자연수 $N$이 있습니다. 특히 $U_{N+1} = U_N$이므로 $G^{(N+1)} = G^{(N)}$이고, 늦어도 $N$번째 열에서 멈춥니다.

**멈춘 열은 그뢰브너 기저입니다.** $\operatorname{next}(G) = G$이면 모든 쌍 $i < j$에서 $\operatorname{rem}_G(\operatorname{Spol}(g_i, g_j)) = 0$입니다. $G$는 $I$를 생성하므로 [[buchberger-criterion|부흐베르거 판정]]의 (1)에 의해 $I$의 그뢰브너 기저입니다. 이것으로 4를 보였습니다.

**5의 확인.** $G$의 $\Delta_1, \dots, \Delta_s$는 처음 $s$개의 다항식만으로 정해지므로 $G^+$에서도 같습니다. $G^+$의 $\Delta_{s+1}$은 $G$의 $\Delta_0$에 속하면서 $\operatorname{lead}(h) \le \beta$인 $\beta$ 전체입니다. (i) $f$를 $G$로 나눈 몫을 $q_1, \dots, q_s$라 하면, $q_1, \dots, q_s, 0$과 나머지 $0$은 $G^+$에 대한 나눗셈 (2)의 세 조건을 만족합니다. 유일성에 의해 $\operatorname{rem}_{G^+}(f) = 0$입니다. (ii) $f = q_1 g_1 + \cdots + q_s g_s + a^{-1} h$입니다. $f \ne 0$이고 나눗셈 (3)에 의해 $\operatorname{lead}(h) = \operatorname{lead}(\operatorname{rem}_G(f)) \in \Delta_0$이므로 $\mathbf{0} + \operatorname{lead}(h)$는 $G^+$의 $\Delta_{s+1}$에 속합니다. 따라서 $q_1, \dots, q_s, a^{-1}$과 나머지 $0$이 세 조건을 만족합니다. (iii) 이미 본 쌍의 S-다항식은 그때 나머지가 $0$이었거나 그 나머지를 바로 덧붙인 것입니다. (i)과 (ii)를 되풀이해 쓰면 그 뒤의 모든 열에서 나머지가 $0$입니다. 그러니 다시 보아도 $r \ne 0$인 쌍으로 뽑히지 않습니다. (iv) 상수배를 덧붙여도 선두 지수와 생성한 아이디얼은 같으므로 앞의 두 문단이 그대로 통합니다. 멈췄을 때 서로소가 아닌 쌍의 나머지는 모두 $0$이므로 [[buchberger-product-criterion|선두 지수가 서로소인 쌍]]의 (3)에 의해 그뢰브너 기저입니다.

**6의 확인.** $M = \operatorname{Min}(\operatorname{Lead}(I))$라 합시다. $\operatorname{Lead}(I)$는 [[normal-form-modulo-an-ideal|아이디얼에 대한 표준꼴]]의 것이고 $\operatorname{Min}$은 [[dickson-lemma|딕슨 보조정리]]의 것입니다. [[groebner-basis|그뢰브너 기저]]의 (2)의 (v)에 의해 $M$의 원소는 모두 $\operatorname{lead}(g_1), \dots, \operatorname{lead}(g_s)$ 가운데 있고, 이 지수들은 모두 $\operatorname{Lead}(I)$에 속합니다. 그래서 $\mu \in M$이면 $\operatorname{lead}(g_i) = \mu$인 가장 작은 $i$는 남습니다. 거꾸로 $g_i$가 남았다면 $\operatorname{lead}(g_i) \in M$입니다. $\operatorname{lead}(g_i)$는 딕슨 보조정리의 (1)에 의해 $M$의 어떤 원소의 위에 있고 그 원소는 어떤 $\operatorname{lead}(g_j)$인데, 남기는 조건에 의해 둘이 같기 때문입니다. 따라서 $G'$의 항의 선두 지수는 $M$의 원소를 한 번씩 늘어놓은 것이고, 그뢰브너 기저의 (2)의 (v)에 의해 $G'$도 $I$의 그뢰브너 기저입니다. 꼬리 줄이기로 얻는 다항식은 [[reduced-groebner-basis|축소 그뢰브너 기저]]의 (4)에 의해 그 항목의 $g_\mu$이고, 그 (1)에 의해 이것들의 열이 축소 그뢰브너 기저입니다.

**7의 확인.** 동형사상을 $\theta$라 하고 $I_0 = uF[X] + vF[X]$라 합시다. 유한 개의 원소로 생성한 아이디얼의 (6)의 (ii)에 의해 $\theta(I_0) = I$이고, $\theta$는 전단사이므로 $I$의 원상은 $I_0$입니다. $I \ne \{0\}$이므로 축소 그뢰브너 기저의 (6)에 의해 축소 그뢰브너 기저의 원소는 $I_0 = hF[X]$인 모닉 다항식 $h$의 상 하나입니다. $h$는 최대공약원의 (3)의 (i)에 의해 $u$와 $v$의 최대공약원입니다. 두 최대공약원은 그 항목의 (1)에 의해 연관원, 곧 서로의 $0$이 아닌 상수배이므로([[polynomial-ring|다항식환]]의 가역원은 $0$이 아닌 상수입니다) 모닉인 것은 $h$뿐입니다.

## 예시와 반례

:::example[한 번 덧붙이고 멈추는 계산]
$P = \mathbb{Q}[X, Y]$에 [[standard-monomial-orders|차수 사전식 순서]]를 주고 $f_1 = X^2 - Y$, $f_2 = XY - X$에서 시작합니다.

- $G = (g_1, g_2)$, $g_1 = X^2 - Y$, $g_2 = XY - X$. 쌍 $(1, 2)$: $Yg_1 - Xg_2 = X^2 - Y^2$입니다. $X^2$을 $g_1$로 지우면 $-Y^2 + Y$이고 더 지울 수 없습니다. $-1$을 곱한 $g_3 = Y^2 - Y$를 덧붙입니다.
- 쌍 $(1, 3)$: 선두 지수 $(2, 0)$, $(0, 2)$가 서로소이므로 건너뜁니다.
- 쌍 $(2, 3)$: $Yg_2 - Xg_3 = 0$입니다.

볼 쌍이 더 없으므로 멈춥니다. 선두 지수 $(2, 0)$, $(1, 1)$, $(0, 2)$는 어느 것도 다른 것의 위에 있지 않고, 꼬리의 단항식 $Y$, $X$도 어느 선두 지수의 위에 있지 않습니다. 그래서 $(X^2 - Y,\ XY - X,\ Y^2 - Y)$가 축소 그뢰브너 기저입니다.
:::

:::example[처음의 두 식이 모두 버려지는 계산]
사전식 순서에서 $f_1 = X^2 + Y^2$, $f_2 = XY - 1$에서 시작합니다.

- 쌍 $(1, 2)$: $Yg_1 - Xg_2 = X + Y^3$입니다. 두 항 모두 지울 수 없으므로 $g_3 = X + Y^3$을 덧붙입니다. 선두 지수는 $(1, 0)$입니다.
- 쌍 $(1, 3)$: $g_1 - Xg_3 = -XY^3 + Y^2$입니다. $-XY^3$을 $g_2$로 지우면($t = -Y^2$) $0$입니다.
- 쌍 $(2, 3)$: $g_2 - Yg_3 = -Y^4 - 1$입니다. 지울 수 없으므로 $-1$을 곱한 $g_4 = Y^4 + 1$을 덧붙입니다.
- 쌍 $(1, 4)$, $(3, 4)$는 선두 지수가 서로소이므로 건너뜁니다.
- 쌍 $(2, 4)$: $Y^3 g_2 - X g_4 = -X - Y^3 = -g_3$이므로 나머지는 $0$입니다.

선두 지수는 $(2, 0)$, $(1, 1)$, $(1, 0)$, $(0, 4)$입니다. 앞의 둘은 $(1, 0)$의 위에 있으므로 $g_1$과 $g_2$를 버립니다. 꼬리 $Y^3$과 $1$은 지울 수 없으므로 축소 그뢰브너 기저는 $\{X + Y^3,\ Y^4 + 1\}$입니다. 둘째 식에는 $Y$만 나옵니다.
:::

:::example[한 변수에서 최대공약원 구하기]
$n = 1$이고 부정원을 $X$로 쓰기로 하고 $f_1 = X^3 - 1$, $f_2 = X^2 - 1$에서 시작합니다. 단항식 순서는 하나뿐입니다.

- 쌍 $(1, 2)$: $f_1 - Xf_2 = X - 1$입니다. 지울 수 없으므로 $g_3 = X - 1$을 덧붙입니다.
- 쌍 $(1, 3)$: $f_1 - X^2 g_3 = X^2 - 1 = f_2$이므로 나머지는 $0$입니다.
- 쌍 $(2, 3)$: $f_2 - Xg_3 = X - 1 = g_3$이므로 나머지는 $0$입니다.

선두 지수는 $3$, $2$, $1$이므로 $f_1$과 $f_2$를 버리면 $X - 1$이 남습니다. $X^3 - 1$과 $X^2 - 1$의 모닉인 최대공약원입니다.
:::

:::counterexample[처음의 쌍만 보고 멈춘 계산]
둘째 예에서 처음에 있던 쌍 $(1, 2)$만 보고 $(g_1, g_2, g_3)$에서 멈추면 그뢰브너 기저가 아닙니다. $Y^4 + 1 = -g_2 + Yg_3$은 아이디얼에 속하지만 그 선두 지수 $(0, 4)$는 $(2, 0)$, $(1, 1)$, $(1, 0)$ 어느 것의 위에도 있지 않습니다. 새로 덧붙인 원소가 만드는 쌍도 보아야 합니다.
:::

## 확인 질문

:::check[일차식 $X + Y - 1$, $X - Y$에 이 절차를 쓰면 무엇을 하게 되는가?]
사전식 순서로 하면 $\operatorname{Spol} = (X + Y - 1) - (X - Y) = 2Y - 1$이고 더 지울 수 없으므로 덧붙입니다. $2Y - 1$의 선두 지수 $(0, 1)$은 앞의 두 선두 지수 $(1, 0)$과 서로소이므로 여기서 끝납니다. 버리기에서 $X - Y$가 빠지고, 꼬리를 줄이면 $\{X - \tfrac{1}{2},\ Y - \tfrac{1}{2}\}$입니다. 첫 식에서 둘째 식을 빼고 다시 대입하는 소거법과 같은 계산입니다.
:::

:::check[입력이 모두 $0$이면 이 절차는 무엇을 내놓는가? 입력에 $0$이 아닌 상수가 있으면 축소 그뢰브너 기저는?]
모두 $0$이면 1에서 빈 열이 되고 볼 쌍이 없으므로 바로 멈춥니다. 빈 열은 $\{0\}$의 그뢰브너 기저입니다. $0$이 아닌 상수 $c$가 있으면 $I = P$이고, 그 열로 나눈 나머지는 언제나 $0$이므로(나눗셈 (7)) 아무것도 덧붙이지 않고 멈춥니다. 버리기에서 선두 지수가 $\mathbf{0}$인 것 하나만 남고 축소 그뢰브너 기저는 $\{1\}$입니다.
:::
