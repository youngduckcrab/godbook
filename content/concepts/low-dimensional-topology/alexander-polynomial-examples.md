---
title: 알렉산더 다항식의 계산
title_en: Computing Alexander Polynomials
aliases: [알렉산더 다항식의 예, 세잎매듭의 알렉산더 다항식, 8자 매듭의 알렉산더 다항식, 교대 꼬기의 알렉산더 다항식, Alexander polynomial of the trefoil, Alexander polynomial of the figure-eight knot]
kind: proposition
field: low-dimensional-topology
msc: ["57K14", "57K10"]
level: undergrad
summary: 부호가 모두 양인 교대 꼬기의 열과 8자 매듭의 알렉산더 다항식을 색칠의 방정식을 풀어 구한다. 행렬식과 색칠 가군으로 가르지 못한 두 매듭이 이 다항식으로 갈라지고, 거울상은 갈라지지 않을 수 있다. 평면이 아닌 두 다이어그램에서는 알렉산더 아이디얼을 구한다.
requires: [link-diagram, link-diagram-examples, equivalence-of-link-diagrams, mirror-reverse-crossing-change, connected-sum-of-diagrams, linking-number, faces-of-a-diagram, planar-diagram, quandle-coloring, coloring-matrix-and-module, determinant-of-a-link-diagram, jones-polynomial-examples, alexander-matrix, alexander-ideal-is-invariant, alexander-polynomial, alexander-polynomial-properties, laurent-polynomial-ring, finite-sums-in-a-ring, mathematical-induction]
proof: full
sources:
  - ref: boden-virtual-knot-groups
    loc: "Table 2, p. 38"
    checked: original
    note: "출처의 표는 번호가 있는 매듭의 다항식을 늘어놓는다. 가상 종수가 0 이라고 적힌 3.6, 4.108, 5.2445 의 값 t² − t + 1, t² − 3t + 1, t⁴ − t³ + t² − t + 1 은 이 항목의 T_3, F, T_5 의 값과 같고, 6.89187 과 6.89198 의 값 (t² − t + 1)² 은 (4)의 r = 2 인 값과 같다. 표에는 계산이 없다. 이 항목은 색칠의 방정식으로 계산한다."
  - ref: birman-brendle-braids-survey
    loc: "4.2절, 식 (15), p. 47"
    checked: original
    note: "출처는 땋은 끈 X 의 닫힘의 알렉산더 다항식이 축소 뷔라우 표현의 값에서 det(ρ̄(X) − I)/(1 + t + … + t^{n−1}) 로 계산된다는 것을 다른 책을 인용해 적는다. 가닥이 둘이면 σ_1 의 값이 −t 이므로 σ_1^n 에서 이 식은 ((−t)^n − 1)/(1 + t) 이고, (1)의 값의 가역원 배이다. 이 항목은 땋은 끈을 쓰지 않고 색칠의 방정식으로 계산한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
코드, 매듭 다이어그램은 [[link-diagram|연환 다이어그램]], 동치 $\sim$은 [[equivalence-of-link-diagrams|다이어그램의 동치]], 평면은 [[planar-diagram|평면 다이어그램]], $D^-$는 [[mirror-reverse-crossing-change|거울상]], $D \#_{p,q} D'$은 [[connected-sum-of-diagrams|다이어그램의 연결합]]의 것이다. 정수 $n \ge 1$에 대한 $T_n$과 8자 매듭의 다이어그램 $F$는 [[jones-polynomial-examples|존스 다항식의 계산]]의 것이다. $T_1$은 O1+ U1+, $T_2$는 호프 연환, $T_3$은 오른손 세잎매듭의 다이어그램이다. 알렉산더 아이디얼 $\mathfrak{f}_1(D)$는 [[alexander-ideal-is-invariant|알렉산더 아이디얼은 불변량이다]], 알렉산더 다항식 $\mathsf{Al}_D$는 [[alexander-polynomial|평면 다이어그램의 알렉산더 다항식]]의 것이다. 곧 $\mathsf{Al}_D$는 $0$이거나, 최저차수가 $0$이고 최고차계수가 양수인 대표이다.

1. ($T_n$의 값) 모든 $n \ge 1$에서 $T_n$은 면이 $n + 2$개인 평면 다이어그램이고
   $$
   \begin{aligned}
   &\mathsf{Al}_{T_n} = \sum_{i=0}^{n-1} (-1)^{n-1-i}\, t^i \\
   &\ = t^{n-1} - t^{n-2} + \cdots + (-1)^{n-1}
   \end{aligned}
   $$
   이다. $n = 1, 2, 3, 5$일 때 값은 차례로 $1$, $t - 1$, $t^2 - t + 1$, $t^4 - t^3 + t^2 - t + 1$이다. $\operatorname{width} \mathsf{Al}_{T_n} = n - 1$이므로 $m \ne n$이면 $T_m$과 $T_n$은 동치가 아니다.
2. (8자 매듭) $F$는 평면이고 $\mathsf{Al}_F = t^2 - 3t + 1$이다. 따라서 모든 $n \ge 1$에서 $F$는 $T_n$과도 $T_n^-$와도 동치가 아니다.
3. (행렬식과 색칠 가군보다 많이 가른다) $T_5$와 $F$는 행렬식이 모두 $5$이고 색칠 가군이 동형이지만 $\mathsf{Al}_{T_5} \ne \mathsf{Al}_F$이다.
4. (연결합) $r \ge 1$이면 $\mathsf{Al}_D = (t^2 - t + 1)^r$인 평면 매듭 다이어그램 $D$가 있다. $D$와 $D'$이 $T_3$이나 $T_3^-$에서 교차점의 이름을 서로 겹치지 않게 바꾼 다이어그램이면, 어느 변에서 이어도 $\mathsf{Al}_{D \#_{p,q} D'} = (t^2 - t + 1)^2$이다.
5. (가르지 못하는 두 다이어그램) 모든 $n \ge 1$에서 $\mathsf{Al}_{T_n^-} = \mathsf{Al}_{T_n}$이다. 그러나 $n \ge 2$이면 $T_n$과 $T_n^-$는 동치가 아니다.
6. (평면이 아닌 두 다이어그램) 가상 세잎매듭의 다이어그램 O1+ O2+ U1+ U2+의 알렉산더 아이디얼은 $\mathfrak{f}_1(\bigcirc)$와 같이 $\mathbb{Z}[t^{\pm 1}]$이다. 가상 호프 연환의 다이어그램 (O1+)(U1+)의 알렉산더 아이디얼은 $\mathfrak{f}_1(T_2)$와 같이 $(t - 1)\,\mathbb{Z}[t^{\pm 1}]$이다. 그러나 가상 호프 연환의 다이어그램은 $T_2$와 동치가 아니다.
:::

:::english
Codes, knot diagrams, equivalence $\sim$, planar diagrams, the mirror image $D^-$ and the connected sum $D \#_{p,q} D'$ are as in their entries. The diagrams $T_n$, for integers $n \ge 1$, and the figure-eight knot diagram $F$ are those of the entry on computing Jones polynomials. $T_1$ is O1+ U1+, $T_2$ is the Hopf link diagram and $T_3$ is the right-handed trefoil diagram. The Alexander ideal $\mathfrak{f}_1(D)$ and the Alexander polynomial $\mathsf{Al}_D$ are as in their entries; that is, $\mathsf{Al}_D$ is $0$ or the representative with lowest degree $0$ and positive leading coefficient.

1. (The values for $T_n$) For every $n \ge 1$, $T_n$ is a planar diagram with $n + 2$ faces and
   $$
   \begin{aligned}
   &\mathsf{Al}_{T_n} = \sum_{i=0}^{n-1} (-1)^{n-1-i}\, t^i \\
   &\ = t^{n-1} - t^{n-2} + \cdots + (-1)^{n-1}.
   \end{aligned}
   $$
   For $n = 1, 2, 3, 5$ the values are $1$, $t - 1$, $t^2 - t + 1$, $t^4 - t^3 + t^2 - t + 1$, in this order. Since $\operatorname{width} \mathsf{Al}_{T_n} = n - 1$, the diagrams $T_m$ and $T_n$ are not equivalent if $m \ne n$.
2. (Figure-eight knot) $F$ is planar and $\mathsf{Al}_F = t^2 - 3t + 1$. Hence $F$ is equivalent neither to $T_n$ nor to $T_n^-$ for any $n \ge 1$.
3. (Finer than the determinant and the coloring module) $T_5$ and $F$ both have determinant $5$ and have isomorphic coloring modules, but $\mathsf{Al}_{T_5} \ne \mathsf{Al}_F$.
4. (Connected sums) For every $r \ge 1$ there is a planar knot diagram $D$ with $\mathsf{Al}_D = (t^2 - t + 1)^r$. If $D$ and $D'$ are obtained from $T_3$ or $T_3^-$ by renaming the crossings so that the names do not overlap, then $\mathsf{Al}_{D \#_{p,q} D'} = (t^2 - t + 1)^2$ whichever edges are joined.
5. (Two diagrams that are not separated) $\mathsf{Al}_{T_n^-} = \mathsf{Al}_{T_n}$ for every $n \ge 1$. However, $T_n$ and $T_n^-$ are not equivalent if $n \ge 2$.
6. (Two nonplanar diagrams) The Alexander ideal of the virtual trefoil diagram O1+ O2+ U1+ U2+ is $\mathbb{Z}[t^{\pm 1}]$, the same as $\mathfrak{f}_1(\bigcirc)$. The Alexander ideal of the virtual Hopf link diagram (O1+)(U1+) is $(t - 1)\,\mathbb{Z}[t^{\pm 1}]$, the same as $\mathfrak{f}_1(T_2)$. However, the virtual Hopf link diagram is not equivalent to $T_2$.
:::

## 직관

알렉산더 다항식을 구할 때 큰 행렬의 행렬식을 꼭 전개해야 하는 것은 아닙니다. 색칠의 방정식을 풀어 가군의 제시를 작게 줄여도 되기 때문입니다. 한 색을 기준으로 잡고 다른 색을 "기준 $+$ (로랑 다항식) $\times d$" 꼴로 차례로 적어 나가면, 마지막에 $d$에 걸리는 조건 하나가 남습니다. 그 조건이 $f \cdot d = 0$이면 $f$가 알렉산더 아이디얼을 생성합니다. 변수가 하나만 남는 것은 여기 나오는 다이어그램이 단순해서이고, 언제나 그런 것은 아닙니다.

$T_n$은 두 가닥이 $n$번 꼬인 모양입니다. 꼬임을 하나 지날 때마다 이웃한 두 색의 차가 $-t$배가 됩니다. $n$번 지나 처음으로 돌아오려면 그 차들의 합 $d(1 - t + t^2 - \cdots)$이 $0$이어야 합니다. $t = -1$이면 합이 $nd$가 되어 행렬식이 $n$이 됩니다. $T_5$와 8자 매듭은 이 한 점에서 우연히 만났을 뿐, 식 전체는 다릅니다.

이 다항식에도 한계가 있습니다. $T_n$의 값은 계수를 거꾸로 읽어도 부호만 달라져서 거울상과 구별되지 않습니다. 존스 다항식은 이 둘을 가릅니다.

## 증명

:::idea
다이어그램마다 색칠의 방정식을 풀어 색이 $x + \mu(p)d$이고 조건이 $qd = 0$인 꼴로 적는다. 그러면 알렉산더 아이디얼이 $q$로 생성된다.
:::

:::hint
$T_n$에서 교차점 $c$를 위로 지나는 토막의 색을 $x_c$라 하세요. $c$를 아래로 지나는 끈은 어느 토막에서 와서 어느 토막으로 가나요?
:::

:::proof
$M$은 $\mathbb{Z}[t^{\pm 1}]$-가군이고, 색칠은 $\operatorname{Alex}_t(M)$-색칠이며, 조건은 [[quandle-coloring|퀀들 색칠]]의 7의 것이다. 색칠을 "$qd = 0$인 쌍 $(x, d)$와 색 $x + \mu(p)d$"로 적을 수 있으면, [[alexander-matrix|알렉산더 행렬과 알렉산더 가군]]의 2와 알렉산더 아이디얼은 불변량이다의 5에 의해 $\mathfrak{f}_1(D) = q\,\mathbb{Z}[t^{\pm 1}]$이다. 이 문장을 $(\dagger)$로 가리킨다.

**(1)** 교차점의 이름은 $1, \dots, n$이고 $n$의 다음 이름을 $1$, $1$의 앞 이름을 $n$으로 읽는다. $c$의 다음 이름을 $c^+$, 앞 이름을 $c^-$로 쓰면 $\nu(c_o) = (c^+)_u$, $\nu(c_u) = (c^+)_o$이다.

*평면.* 부호가 모두 $1$이므로 [[faces-of-a-diagram|다이어그램의 면]]의 표에 의해 $\alpha_{T_n}$은 $\operatorname{out}(c_o) = (c, 1)$과 $\operatorname{in}((c^+)_u) = (c^+, 0)$을, $\operatorname{out}(c_u) = (c, 2)$와 $\operatorname{in}((c^+)_o) = (c^+, 3)$을 맞바꾼다. 면 치환은 $(c, i)$를 $\alpha_{T_n}(c, i + 1)$로 보내므로
$$
\begin{aligned}
(c, 0) &\to (c^+, 0), & (c, 1) &\to (c^+, 3), \\
(c, 2) &\to (c^-, 2), & (c, 3) &\to (c^-, 1)
\end{aligned}
$$
이다. 면은 모든 $(c, 0)$의 집합, 모든 $(c, 2)$의 집합, 그리고 $c$마다 $\{(c, 1), (c^+, 3)\}$이다. 모두 $n + 2$개이다. $n \ge 2$이면 $1 \le c < n$에서 $c$와 $c + 1$이 이웃하고, $n = 1$이면 교차점이 하나이므로 조각은 하나이다. 따라서 $T_n$은 평면이다.

*색칠.* (위 가닥)의 조건은 변 $(c^-)_u$와 변 $c_o$의 색이 같다는 것이다. 이 색을 $x_c$라 하자. 그러면 변 $c_u$의 색은 $x_{c^+}$이다. 통과 $c_u$로 들어오는 변은 $(c^-)_o$이고 그 색은 $x_{c^-}$이므로 (아래 가닥)의 조건은
$$
x_{c^+} = t x_{c^-} + (1 - t)x_c
$$
이다. $x_0 = x_n$, $x_{n+1} = x_1$로 두면 $1 \le c \le n$에서 $x_{c+1} - x_c = -t(x_c - x_{c-1})$이다. $x = x_0$, $d = x_1 - x_0$, $s_j = \sum_{i=0}^{j-1} (-t)^i$($0 \le j \le n + 1$)로 두면, 이 조건들은 귀납으로 $0 \le j \le n + 1$인 모든 $j$에서 $x_j = x + s_j d$라는 것과 같다. 여기에 $x_n = x_0$과 $x_{n+1} = x_1$, 곧 $s_n d = 0$과 $s_{n+1}d = d$가 더해진다. $s_{n+1} = 1 - t s_n$이므로 뒤의 것은 앞의 것에서 나온다. 거꾸로 $s_n d = 0$인 쌍 $(x, d)$는 $1 \le c \le n$에서 $x_c = x + s_c d$로 색칠을 하나 정하고, $x = x_n$이고 $d = x_1 - x_n$이므로 쌍과 색칠은 하나씩 대응한다. $(\dagger)$에 의해 $\mathfrak{f}_1(T_n) = s_n\,\mathbb{Z}[t^{\pm 1}]$이다. $0 \le i \le n - 1$에서 $s_n$의 $i$차 계수는 $(-1)^i$이고 다른 계수는 $0$이므로, $(-1)^{n-1}s_n$의 최저차수는 $0$이고 최고차계수는 $1$이다. 이것이 진술의 식이다.

폭은 $n - 1$이고, 평면 다이어그램의 알렉산더 다항식의 (4)에 의해 $m \ne n$이면 $T_m$과 $T_n$은 동치가 아니다.

**(2)** 평면이라는 것은 평면 다이어그램의 (4)이다. $F$는 O1− U2− O3+ U4+ O2− U1− O4+ U3+이다. (위 가닥)의 조건에 의해 색은 네 토막의 것이다. 변 $3_u$, $1_o$의 색을 $x$, 변 $2_u$, $3_o$의 색을 $y$, 변 $4_u$, $2_o$의 색을 $w$, 변 $1_u$, $4_o$의 색을 $z$라 하자. (아래 가닥)의 조건은 교차점 $2$, $4$, $1$, $3$에서 차례로
$$
\begin{aligned}
x &= ty + (1 - t)w, \\
w &= ty + (1 - t)z, \\
w &= tz + (1 - t)x, \\
x &= tz + (1 - t)y
\end{aligned}
$$
이다. 교차점 $1$과 $2$의 부호가 $-1$이어서 첫째와 셋째에서는 들어오는 변의 색이 왼쪽에 있다. $e = y - w$로 두면 첫째는 $x = w + te$이다. 셋째에서 $t(z - w) = -(1 - t)te$이고 $t$는 가역원이므로 $z = w + (t - 1)e$이다. 이것을 둘째에 넣으면 $0 = te - (t - 1)^2 e$, 넷째에 넣으면 $te = t(t - 1)e + (1 - t)e$가 되고, 둘 다 $(t^2 - 3t + 1)e = 0$이다. 따라서 색칠은 $(t^2 - 3t + 1)e = 0$인 쌍 $(w, e)$와 하나씩 대응하고, $\mu$의 값은 $x$, $y$, $w$, $z$의 토막에서 $t$, $1$, $0$, $t - 1$이다. $(\dagger)$에 의해 $\mathsf{Al}_F = t^2 - 3t + 1$이다.

(1)의 다항식의 계수는 $1$과 $-1$과 $0$뿐이므로 $\mathsf{Al}_F$는 어느 $\mathsf{Al}_{T_n}$과도 다르다. $T_n^-$는 (5)에서 보일 $\mathsf{Al}_{T_n^-} = \mathsf{Al}_{T_n}$에 의해 같다.

**(3)** [[jones-polynomial-examples|존스 다항식의 계산]]의 $T_5$는 [[determinant-of-a-link-diagram|다이어그램의 행렬식]]의 (7)의 $T_5$와 동형이다. 뒤의 것은 이름이 $0, 1, 2, 3, 4$이고, 부호가 모두 $1$이며, $c$의 다음 이름이 $5$로 나눈 나머지로 $c + 1$일 때 위 통과 $c$의 다음은 아래 통과 $c + 1$, 아래 통과 $c$의 다음은 위 통과 $c + 1$이다. 그러므로 $\{0, 1, 2, 3, 4\}$의 $0$을 $5$로 바꾸고 나머지를 그대로 두는 함수가 동형이다. 따라서 행렬식은 $5$이고 색칠 가군은 $\mathbb{Z}/5\mathbb{Z} \oplus \mathbb{Z}$이다. $F$의 행렬식도 같은 항목의 (3)에 의해 $5$이고, 색칠 가군은 [[coloring-matrix-and-module|색칠 행렬과 색칠 가군]]의 (7)에 의해 같은 군과 동형이다. 알렉산더 다항식은 (1)과 (2)에 의해 폭이 $4$와 $2$로 다르다.

**(4)** $r$에 대한 귀납으로 보인다. $r = 1$이면 $T_3$이다. $D$가 $r$에 대한 다이어그램이면, 교차점의 이름을 $D$의 것과 겹치지 않게 바꾼 $T_3$을 아무 변에서나 이은 것은 [[alexander-polynomial-properties|알렉산더 다항식의 성질]]의 6에 의해 평면이고, 연결합의 1에 의해 성분의 수가 $1 + 1 - 1 = 1$이며, 알렉산더 다항식의 성질의 7에 의해 알렉산더 다항식이 $(t^2 - t + 1)^{r+1}$이다. 이름을 바꾸는 것은 동형이고 동형인 다이어그램은 동치이므로 알렉산더 다항식이 같다. 둘째 문장은 (5)의 $n = 3$인 경우와 곱셈성이다.

**(5)** $g = \mathsf{Al}_{T_n}$의 상수항은 $(-1)^{n-1}$이고 $w = n - 1$이다. $t^{n-1}g(t^{-1})$의 $i$차 계수는 $g$의 $n - 1 - i$차 계수 $(-1)^i$이다. 알렉산더 다항식의 성질의 4에 의해 $\mathsf{Al}_{T_n^-}$는 여기에 $(-1)^{n-1}$을 곱한 것이고, 그 $i$차 계수 $(-1)^{n-1+i}$는 $g$의 $i$차 계수 $(-1)^{n-1-i}$와 같다. $n \ge 2$일 때 동치가 아니라는 것은 존스 다항식의 계산의 (2)이다.

**(6)** 첫째는 알렉산더 다항식의 성질의 8과 알렉산더 아이디얼은 불변량이다의 4이다. 가상 호프 연환에서는 $1_o$로 들어오는 변이 $1_o$이고 $1_u$로 들어오는 변이 $1_u$이므로 (위 가닥)의 조건은 늘 성립하고, 두 변의 색을 $x$와 $x + d$라 하면 (아래 가닥)의 조건은 $x + d = t(x + d) + (1 - t)x$, 곧 $(1 - t)d = 0$이다. $(\dagger)$에 의해 알렉산더 아이디얼은 $1 - t$로 생성되고, 이것은 $t - 1$로 생성되는 것과 같다. (1)에 의해 $\mathfrak{f}_1(T_2)$도 그렇다. 두 다이어그램이 동치가 아니라는 것은 연결수에서 나온다. 성분의 순서쌍 둘에서의 [[linking-number|두 성분의 연결수]]가 가상 호프 연환에서는 $1$과 $0$이고 $T_2$에서는 $1$과 $1$이다. 그 항목의 3의 (ii)에 의해 동치이면 두 값의 쌍이 차례를 빼고 같아야 한다.
:::

## 예시와 반례

:::example[T₄의 색칠과 알렉산더 다항식]
$T_4$에서 이웃한 색의 차는 $d$, $-td$, $t^2d$, $-t^3d$입니다. 네 번 지나 처음 색으로 돌아와야 하므로 $(1 - t + t^2 - t^3)d = 0$이고, 부호를 바꾸어 $\mathsf{Al}_{T_4} = t^3 - t^2 + t - 1$입니다. $1$을 대입하면 $0$이라 성분이 둘이라는 것과 맞고, $-1$을 대입하면 $-4$라 행렬식은 $4$입니다.
:::

:::example[유한한 수로 대입해 본 8자 매듭]
$\mathbb{Z}_{11}$에서 $t$를 $5$로 두면 $t^2 - 3t + 1 = 25 - 15 + 1 = 11$이므로 $0$입니다. $t$가 $5$로 작용하는 가군 $\mathbb{Z}_{11}$에서는 $(t^2 - 3t + 1)e = 0$이 모든 $e$에서 성립하므로 8자 매듭에는 $121$개의 색칠이 있습니다. $w = 0$, $e = 1$로 두면 $x = 5$, $y = 1$, $z = 4$이고, 넷째 조건은 $5 \cdot 4 + (1 - 5) \cdot 1 = 16$으로 $5$와 $11$만큼 다릅니다. 보통의 $11$-색칠($t = -1$)로는 상수 색칠 $11$개뿐입니다.
:::

:::counterexample[대입한 값이 같은 두 알렉산더 다항식]
$T_5$와 8자 매듭의 알렉산더 다항식에 $-1$을 대입하면 둘 다 $5$입니다. $1$을 대입하면 $1$과 $-1$이고, 아이디얼로는 둘 다 $\mathbb{Z}$를 줍니다. 두 값에서 읽은 정보가 모두 같아도 다항식은 다릅니다.
:::

:::counterexample[거울상을 가르지 못하는 T₃]
오른손 세잎매듭과 그 거울상의 알렉산더 다항식은 둘 다 $t^2 - t + 1$이지만 두 다이어그램은 동치가 아닙니다. 알렉산더 다항식이 같다는 것에서 동치라는 결론을 끌어낼 수는 없습니다.
:::

## 확인 질문

:::check[이어 붙인 다이어그램의 구별]
$T_3$ 둘의 연결합과 $T_5$는 동치인가요?

**답.** 아닙니다. 알렉산더 다항식이 각각 $(t^2 - t + 1)^2 = t^4 - 2t^3 + 3t^2 - 2t + 1$과 $t^4 - t^3 + t^2 - t + 1$입니다. 폭은 $4$로 같지만 계수가 다릅니다. $-1$을 대입한 값 $9$와 $5$로도 가를 수 있습니다.
:::

:::check[가상 세잎매듭과 원]
(6)에서 가상 세잎매듭의 알렉산더 아이디얼은 $\bigcirc$의 것과 같습니다. 이것으로 가상 세잎매듭이 $\bigcirc$와 동치라고 말할 수 있나요?

**답.** 없습니다. 불변량이 같다는 것은 그 불변량으로 가르지 못한다는 뜻일 뿐입니다. 다른 불변량이 둘을 가를 수도 있습니다.
:::
