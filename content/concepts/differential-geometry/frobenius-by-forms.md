---
title: 형식으로 쓴 프로베니우스 정리
title_en: "The Frobenius Theorem in Terms of Forms"
aliases: ["미분형식으로 쓴 프로베니우스 정리", "적분 가능 조건 α ∧ dα = 0", "1-형식의 적분인자", "접분포를 정하는 1-형식", "Frobenius theorem for differential forms", "integrability condition", "integrating factor"]
kind: theorem
field: differential-geometry
msc: ["58A10", "58A30", "53C12"]
level: grad
summary: "접분포를 일차독립인 1-형식들이 함께 0이 되는 곳으로 적는다. 접분포가 대합적인 것을 그 1-형식들의 외미분으로 판정하는 네 조건이 같다는 것을 증명하고, 이때 1-형식들이 국소적으로 함수의 미분의 함수배의 합으로 적힌다는 것을 얻는다."
requires: [differential-form-on-a-manifold, exterior-derivative-on-a-manifold, distribution-on-a-manifold, frobenius-theorem, vector-field-as-derivation, submanifold-of-an-abstract-manifold, tangent-space-as-derivations]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Frobenius Theorem; Prelude to Lie Algebroids, appendices.tex:51–94, 162–169"
    checked: original
    note: "출처의 프로베니우스 정리는 벡터장의 괄호로 적혀 있고, 이 항목은 그것을 1-형식의 말로 옮긴다. 접분포에서 0이 되는 1-형식들은 162–169행의 예에 소멸자로 나온다. 예시 '대합적이지 않은 접분포'의 1-형식 dz − y dx가 정하는 접분포는 77–82행의 연습문제에 있는 표준 접촉분포와 같다. 83–88행의 연습문제의 힌트는 대합적인 접분포 위에서 미분이 0인 함수를 찾는 것으로, (3)과 같은 발상이다."
  - ref: cannas-symplectic-geometry
    loc: "1.5 Darboux and Moser Theorems, p.13"
    checked: original
    note: "곡면에서 0이 되지 않는 1-형식을 국소적으로 함수와 함수의 미분의 곱으로 적을 수 있다는 사실을 쓰는 곳이다. (4)의 2차원인 경우이고, 예시 '적분인자'가 그 보기이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
형식은 [[differential-form-on-a-manifold|다양체 위의 미분형식]], 외미분은 [[exterior-derivative-on-a-manifold|다양체의 외미분]], 접분포와 대합적, 적분다양체, 평평한 차트는 [[distribution-on-a-manifold|접분포와 적분다양체]]의 것이다. $M$은 $m$차원 다양체이고 $0 \le k \le m$이며 $r = m - k$이다.

**접분포를 정하는 형식.** $O \subseteq M$이 열린집합이고 $\alpha_1, \dots, \alpha_r \in \Omega^1(O)$라 하자. 모든 $q \in O$에서 $(\alpha_1)_q, \dots, (\alpha_r)_q$가 일차독립이면 이 $1$-형식들이 $O$에서 **일차독립**이라 한다. $D$가 $M$ 위의 $k$차원 접분포이고, $O$에서 일차독립인 $\alpha_1, \dots, \alpha_r$가 모든 $q \in O$에서
$$
\begin{aligned}
D_q = \{v \in T_qM :\ &(\alpha_i)_q(v) = 0, \\
&1 \le i \le r\}
\end{aligned}
$$
를 만족하면 $\alpha_1, \dots, \alpha_r$가 $O$에서 **$D$를 정한다**고 한다. $r = 0$이면 형식이 하나도 없고 오른쪽은 $T_qM$이다.

다음이 성립한다.

1. (형식과 접분포)
   - (i) $\alpha_1, \dots, \alpha_r \in \Omega^1(M)$이 $M$에서 일차독립이면, 이들이 $M$에서 정하는 $k$차원 접분포가 꼭 하나 있다.
   - (ii) $D$가 $k$차원 접분포이면 $M$의 모든 점은 $D$를 정하는 $1$-형식 $\alpha_1, \dots, \alpha_r$가 있는 열린 근방을 갖는다.
   - (iii) $\alpha_1, \dots, \alpha_r$와 $\beta_1, \dots, \beta_r$가 모두 $O$에서 $D$를 정하면, $\beta_i = \sum_j g_{ij}\alpha_j$인 $g_{ij} \in C^\infty(O)$가 꼭 하나씩 있고 행렬 $[g_{ij}]$는 $O$의 모든 점에서 가역이다.
2. (대합성의 판정) $\alpha_1, \dots, \alpha_r$가 $M$에서 접분포 $D$를 정한다고 하자. 다음 넷은 같다.
   - (i) $D$는 대합적이다.
   - (ii) 모든 $i$와 $p \in M$, $v, w \in D_p$에서 $(d\alpha_i)_p(v, w) = 0$이다.
   - (iii) 모든 $p \in M$에 대하여 $p$의 열린 근방 $O$와 $\beta_{ij} \in \Omega^1(O)$가 있어, $O$에서 모든 $i$에 대하여 $d\alpha_i = \sum_{j=1}^{r} \beta_{ij} \wedge \alpha_j$이다.
   - (iv) 모든 $i$에서 $d\alpha_i \wedge \alpha_1 \wedge \dots \wedge \alpha_r = 0$이다.
3. (함수로 적기) $D$가 대합적인 것은 정확히, $M$의 모든 점이 어떤 열린 근방 $O$와 $f_1, \dots, f_r \in C^\infty(O)$를 가져 $df_1, \dots, df_r$가 $O$에서 $D$를 정할 때이다. 이때 $\alpha_1, \dots, \alpha_r$도 $O$에서 $D$를 정하면, 모든 점에서 가역인 $[g_{ij}]$가 있어 $O$에서 $\alpha_i = \sum_j g_{ij}\,df_j$이다.
4. (형식 하나) $\alpha \in \Omega^1(M)$이 모든 점에서 $0$이 아니면 다음 셋은 같다.
   - (i) $\alpha$가 정하는 $m - 1$차원 접분포가 대합적이다.
   - (ii) $\alpha \wedge d\alpha = 0$이다.
   - (iii) $M$의 모든 점이 어떤 열린 근방 $O$와 $f, g \in C^\infty(O)$를 가져, $g$는 $O$에서 $0$이 되지 않고 $O$에서 $\alpha = g\,df$이다.

   (iii)의 $1/g$을 $\alpha$의 **적분인자**(integrating factor)라 한다.
5. (적분다양체) $\alpha_1, \dots, \alpha_r$가 $M$에서 $D$를 정하고 $L$이 $M$의 $k$차원 [[submanifold-of-an-abstract-manifold|잠긴 부분다양체]]이며 $\iota : L \to M$이 포함사상이라 하자. $L$이 $D$의 적분다양체인 것은 정확히 모든 $i$에서 $\iota^*\alpha_i = 0$일 때이다.
:::

:::english
Let $M$ be an $m$-dimensional manifold and $r = m - k$. One-forms $\alpha_1, \dots, \alpha_r$ that are linearly independent at every point of an open set $O$ **define** a $k$-dimensional distribution $D$ on $O$ if $D_q$ is their common kernel for all $q \in O$.

1. (Forms and distributions) Independent one-forms on $M$ define a unique distribution. Every distribution is defined near each point by one-forms, and two such systems on $O$ differ by a smooth matrix $[g_{ij}]$ that is invertible at every point.
2. (Criterion) If $\alpha_1, \dots, \alpha_r$ define $D$ on $M$, the following are equivalent: (i) $D$ is involutive; (ii) $(d\alpha_i)_p(v, w) = 0$ for all $v, w \in D_p$; (iii) near each point $d\alpha_i = \sum_j \beta_{ij} \wedge \alpha_j$ for some one-forms $\beta_{ij}$; (iv) $d\alpha_i \wedge \alpha_1 \wedge \dots \wedge \alpha_r = 0$ for all $i$.
3. (Functions) $D$ is involutive exactly when near each point it is defined by differentials $df_1, \dots, df_r$. Then $\alpha_i = \sum_j g_{ij}\,df_j$ with $[g_{ij}]$ invertible at every point.
4. (One form) For a nowhere zero $\alpha$: its kernel is involutive exactly when $\alpha \wedge d\alpha = 0$, and exactly when near each point $\alpha = g\,df$ with $g$ nowhere zero. The function $1/g$ is an **integrating factor**.
5. (Integral manifolds) An immersed submanifold $\iota : L \to M$ of dimension $k$ is an integral manifold of $D$ exactly when $\iota^*\alpha_i = 0$ for all $i$.
:::

## 직관

부분공간은 벡터 몇 개로 생성해서 정할 수도 있고 일차방정식 몇 개의 해로 정할 수도 있습니다. 접분포에서 앞의 것이 국소 틀이고 뒤의 것이 $1$-형식들입니다. 대합적이라는 조건은 벡터장의 말로는 괄호가 밖으로 나가지 않는다는 것인데, 형식의 말로는 $d\alpha_i$가 $D$의 벡터 둘에서 $0$이라는 것입니다. 두 말을 잇는 것은 외미분의 불변 공식입니다. $\alpha_i$가 $X$와 $Y$에서 모두 $0$이면 공식에 남는 항은 $-\alpha_i([X, Y])$뿐입니다.

형식으로 쓰면 판정이 계산 하나로 끝납니다. 국소 틀을 찾을 필요 없이 $d\alpha_i$를 구해 쐐기곱하면 됩니다.

(4)는 미분방정식에서 오래된 물음에 답합니다. $\alpha = 0$이라는 식에 함수를 곱해 $df = 0$ 꼴로 만들 수 있으면 해를 따라 $f$가 일정합니다. 일계 선형 미분방정식에 곱하던 적분인자도 이렇게 곱하는 함수입니다. 이차원에서는 $3$-형식이 모두 $0$이므로 국소적으로 늘 그렇게 할 수 있고, 삼차원부터는 조건이 생깁니다.

## 증명

:::idea
점의 근방에서 $\alpha_1, \dots, \alpha_r$를 $1$-형식의 틀로 늘리고 쌍대인 벡터장의 틀을 잡는다. $D$는 그 뒤쪽 벡터장들이 생성한다. 이 틀에서 $d\alpha_i$의 계수를 보면 (2)의 (ii)–(iv)는 모두 같은 계수들이 $0$이라는 말이다.
:::

:::hint
$X$와 $Y$가 $D$에 접하면 $d\alpha_i(X, Y)$를 불변 공식으로 적었을 때 무엇이 남는가? $d\alpha_i \wedge \alpha_1 \wedge \dots \wedge \alpha_r$에 $D_p$의 두 벡터와 $\alpha_j$들의 쌍대 벡터 $r$개를 넣으면 무엇이 나오는가?
:::

:::proof
**(맞춘 틀).** $\alpha_1, \dots, \alpha_r$가 $p$의 어떤 근방에서 일차독립인 $1$-형식이라 하자. $p$를 품는 차트 $(U, x)$에서 $d_px_1, \dots, d_px_m$이 $T_pM$의 쌍대공간의 기저이므로, 그 가운데 $k$개를 더해 $(\alpha_1)_p, \dots, (\alpha_r)_p$를 기저로 늘릴 수 있다. 그 $k$개의 $dx_j$를 $\varepsilon_{r+1}, \dots, \varepsilon_m$이라 하고 $i \le r$이면 $\varepsilon_i = \alpha_i$라 하자. $\varepsilon_i = \sum_j a_{ij}\,dx_j$의 행렬 $[a_{ij}]$는 $p$에서 가역이고 행렬식은 연속이므로 $p$의 어떤 열린 근방 $O$에서 가역이다. 역행렬 $[b_{ij}]$의 성분은 매끄럽고, $E_j = \sum_l b_{lj}\frac{\partial}{\partial x_l}$로 두면 $O$에서 $\varepsilon_i(E_j)$는 $i = j$이면 $1$, 아니면 $0$이다. 그러므로 $O$의 점마다 $\alpha_1, \dots, \alpha_r$가 함께 $0$이 되는 부분공간의 기저는 $E_{r+1}, \dots, E_m$이다.

**(1).** (i) 맞춘 틀의 $E_{r+1}, \dots, E_m$이 국소 틀이다. (ii) $D$의 국소 틀 $X_1, \dots, X_k$에 좌표 벡터장 $r$개를 더해 $p$에서 기저가 되게 한다. 성분의 행렬은 $p$의 근방에서 가역이므로 거기에서 쌍대인 매끄러운 $1$-형식들이 있고, 더한 $r$개의 벡터장에 대응하는 $r$개가 $D$를 정한다. (iii) 맞춘 틀에서 $\beta_i = \sum_{j=1}^{m} \beta_i(E_j)\,\varepsilon_j$이고 $j > r$이면 $E_j$가 $D$에 접하므로 $\beta_i(E_j) = 0$이다. 그래서 $g_{ij} = \beta_i(E_j)$이다. 점마다 $\alpha_j$들이 일차독립이므로 $g_{ij}$는 하나뿐이고, 국소적으로 매끄러우므로 $O$ 전체에서 매끄럽다. $\beta_i$들도 일차독립이므로 $[g_{ij}]$는 가역이다.

**(2).** $r = 0$이면 (ii)–(iv)는 조건이 없고 $D_p = T_pM$은 대합적이다. $r \ge 1$이라 하자.

(i)이면 (ii)이다. $p$의 근방 $O$의 맞춘 틀에서 $v = \sum_{j > r} a_jE_j|_p$, $w = \sum_{j > r} b_jE_j|_p$로 적고, 같은 실수 계수로 $X = \sum_{j > r} a_jE_j$, $Y = \sum_{j > r} b_jE_j$를 $O$에서 정한다. 둘은 $D$에 접하므로 $[X, Y]$도 그렇고, 다양체의 외미분의 (5)에 의해
$$
\begin{aligned}
d\alpha_i(X, Y) &= X(\alpha_i(Y)) - Y(\alpha_i(X)) \\
&\quad - \alpha_i([X, Y])
\end{aligned}
$$
의 세 항이 모두 $0$이다. (ii)이면 (i)이다. 열린집합 $O$에서 $X, Y \in \mathfrak{X}(O)$가 $D$에 접하면 같은 식에서 $\alpha_i([X, Y]) = -d\alpha_i(X, Y) = 0$이 모든 $i$에서 성립하므로 $[X, Y]$는 $D$에 접한다.

(ii)이면 (iii)이다. 맞춘 틀에서 $c_{ab} = d\alpha_i(E_a, E_b)$로 쓰면 다양체 위의 미분형식의 (1)의 (i)에 의해
$$
d\alpha_i = \sum_{1 \le a < b \le m} c_{ab}\,\varepsilon_a \wedge \varepsilon_b
$$
이다. $a > r$이면 $E_a$와 $E_b$가 모두 $D$에 접하므로 $c_{ab} = 0$이다. 남은 항에서는 $\varepsilon_a = \alpha_a$이므로 $\beta_{ia} = -\sum_{b > a} c_{ab}\,\varepsilon_b$로 두면 $d\alpha_i = \sum_{a=1}^{r} \beta_{ia} \wedge \alpha_a$이다. (iii)이면 (iv)이다. $\alpha_j \wedge \alpha_1 \wedge \dots \wedge \alpha_r$에는 $\alpha_j$가 두 번 나오므로 $0$이다.

(iv)이면 (ii)이다. $v, w \in D_p$라 하고 $p$에서 $E_1, \dots, E_r$의 값을 $u_1, \dots, u_r$라 하자. $d\alpha_i \wedge (\alpha_1 \wedge \dots \wedge \alpha_r)$에 $v, w, u_1, \dots, u_r$를 쐐기곱의 식으로 넣는다. 둘째 인수에 $v$나 $w$가 들어간 항은 모든 $\alpha_j$가 그 벡터에서 $0$이므로 $0$이다. 남는 것은 $(d\alpha_i)_p(v, w) \cdot \det[\alpha_j(u_l)] = (d\alpha_i)_p(v, w)$ 하나이고, 이것이 $0$이다.

**(3).** $D$가 대합적이면 [[frobenius-theorem|프로베니우스 정리]]의 (1)에 의해 모든 점이 평평한 차트 $(U, z)$의 정의역에 든다. $q \in U$에서 $D_q$의 기저는 앞의 $k$개 좌표 접벡터이므로 $D_q$는 $dz_{k+1}, \dots, dz_m$이 함께 $0$이 되는 부분공간이다. $f_j = z_{k+j}$로 둔다. 거꾸로 $df_1, \dots, df_r$가 $O$에서 $D$를 정하면 $d(df_j) = 0$이므로 $O$에서 (2)의 (ii)가 성립하고 $D$를 $O$로 제한한 것은 대합적이다. 괄호가 $D$에 접하는지는 점마다의 조건이므로 $D$는 대합적이다. 마지막 문장은 (1)의 (iii)이다.

**(4).** $r = 1$인 경우이다. $\alpha$의 차수가 $1$이고 $d\alpha$의 차수가 $2$이므로 $d\alpha \wedge \alpha = \alpha \wedge d\alpha$이고, (i)과 (ii)가 같은 것은 (2)이다. (i)이면 (iii)인 것은 (3)이다. (iii)이면 $g$와 $\alpha$가 $0$이 되지 않으므로 $df$도 그렇고, $df$가 $O$에서 같은 접분포를 정하므로 (3)에 의해 (i)이다.

**(5).** $p \in L$이면 $(\iota^*\alpha_i)_p$는 $(\alpha_i)_p$를 $T_pL$로 제한한 것이다. 모두 $0$인 것은 정확히 $T_pL \subseteq D_p$일 때이고, 두 공간의 차원이 $k$로 같으므로 이것은 $T_pL = D_p$라는 것과 같다.
:::

## 예시와 반례

:::example[대합적이지 않은 접분포]
$\mathbb{R}^3$에서 $\alpha = dz - y\,dx$이면 $d\alpha = dx \wedge dy$이고
$$
\begin{aligned}
\alpha \wedge d\alpha &= dz \wedge dx \wedge dy \\
&= dx \wedge dy \wedge dz
\end{aligned}
$$
는 어느 점에서도 $0$이 아닙니다. 그래서 $\alpha$가 정하는 이차원 접분포는 대합적이 아니고, 공집합이 아닌 어느 열린집합에서도 $\alpha = g\,df$로 적을 수 없습니다.
:::

:::example[적분인자]
$M = \{(x, y) \in \mathbb{R}^2 : x > 0\}$에서 $\alpha = x\,dy - y\,dx$라 합시다. $d\alpha = 2\,dx \wedge dy$는 $0$이 아니지만 이차원이므로 $\alpha \wedge d\alpha = 0$입니다. 실제로
$$
\alpha = x^2\,d\Bigl(\frac{y}{x}\Bigr)
$$
이고 $1/x^2$이 적분인자입니다. $y/x$가 일정한 곳, 곧 원점에서 나오는 반직선은 이 접분포의 적분다양체입니다.
:::

:::counterexample[외미분이 0일 필요는 없다]
앞의 예에서 $d\alpha \ne 0$인데 접분포는 대합적입니다. $d\alpha = 0$이면 (2)의 (ii)에 의해 대합적이지만 거꾸로는 성립하지 않습니다. 같은 접분포를 정하는 $x^{-2}\alpha$의 외미분은 $0$이므로, $d\alpha = 0$인지는 접분포가 아니라 형식을 고르는 데 달려 있습니다.
:::

## 확인 질문

:::check[$\alpha$가 $\alpha \wedge d\alpha = 0$을 만족하고 $g$가 $0$이 되지 않는 매끄러운 함수이면 $\beta = g\alpha$도 $\beta \wedge d\beta = 0$을 만족하는가?]
예. $d\beta = dg \wedge \alpha + g\,d\alpha$이므로 $\beta \wedge d\beta = g\,\alpha \wedge dg \wedge \alpha + g^2\,\alpha \wedge d\alpha$이고, 첫째 항은 $\alpha$가 두 번 나와 $0$입니다. 이 계산에는 $g$가 $0$이 되지 않는다는 것이 쓰이지 않습니다.
:::

:::check[$\mathbb{R}^4$에서 $\alpha_1 = dx_3$, $\alpha_2 = dx_4 - x_1\,dx_2$가 정하는 이차원 접분포는 대합적인가?]
아닙니다. $d\alpha_2 = -dx_1 \wedge dx_2$이고 $d\alpha_2 \wedge \alpha_1 \wedge \alpha_2 = -dx_1 \wedge dx_2 \wedge dx_3 \wedge dx_4$는 $0$이 아닙니다. $d\alpha_1 = 0$이지만 모든 $i$에서 조건이 성립해야 합니다.
:::
