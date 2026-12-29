---
title: 유한 콕세터 군의 위수와 H₃, H₄, F₄형의 푸앵카레 다항식
title_en: Orders of the Finite Coxeter Groups and the Poincaré Polynomials of Types H₃, H₄ and F₄
aliases: [유한 콕세터 군의 원소의 개수, 예외형 바일 군의 위수, E8 바일 군의 위수, H4의 위수 14400, orders of finite Coxeter groups, order of the Weyl group of E8, Poincaré polynomials of H3 H4 F4]
kind: theorem
field: group-theory
msc: ["20F55", "17B22", "05A15"]
level: undergrad
summary: "외톨이인 여섯 형의 유한 콕세터 군의 원소의 개수를, 근 하나의 궤도와 그 근을 고정하는 작은 콕세터 군으로 나누어 구한다. 이어서 매개 부분군에 대한 번갈은 합을 써서 표가 5인 두 형과 F₄형의 푸앵카레 다항식이 인수 몇 개의 곱임을 확인한다."
requires: [positive-definite-coxeter-graph, coxeter-graph, coxeter-system, classification-of-finite-coxeter-groups, coxeter-presentation-of-a-finite-reflection-group, simple-system-of-a-reflection-root-system, standard-parabolic-subgroup, orbit-lengths, longest-element-of-a-coxeter-group, exceptional-root-systems, irreducible-root-system, root-system-h3, root-system-h4, poincare-polynomial-of-a-coxeter-group, poincare-polynomials-of-the-classical-types, alternating-sum-over-parabolic-subgroups, field-of-fractions]
proof: full
sources:
  - ref: geck-malle-reflection-groups
    loc: "1.3절 뒤의 문단 p.3, Theorem 1.4 와 푸앵카레 다항식의 정의 p.3, Table 1 의 G23, G28, G30, G35, G36, G37 줄 p.9, 2.6절의 표 p.13"
    checked: original
    note: "Table 1 의 수들의 곱이 (1)의 위수이고, (2)의 인수에 붙은 첨자가 H₃, H₄, F₄형의 줄의 수와 같다. 출처는 이 수를 불변다항식의 차수로 정하고, 푸앵카레 다항식도 몫환의 차원으로 정한다. 여기서는 불변다항식을 쓰지 않고 길이를 세는 다항식으로 직접 증명한다."
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "2.7절 p.35, Figure 2.7 p.36"
    checked: original
    note: "길이를 세는 다항식이 (2)의 꼴의 곱이라는 것과 형마다의 수의 표가 있다. 출처는 예를 보면 알 수 있는 사실로 소개하고 뒤에서 불변다항식의 차수로 설명한다."
  - ref: martelli-coxeter-polyhedra
    loc: "5.10 Uniform polyhedra, p.42–43"
    checked: original
    note: "출처는 정120포체의 대칭군이 어떤 균일 다포체의 꼭짓점 14400 개에 자유롭고 추이적으로 작용한다고 적는다. (1)의 H₄형의 위수와 같은 수이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 단원을 끝까지 읽고, 푸앵카레 다항식의 등식과 앞 주 소행렬식, 위수의 곱을 다시 계산했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
형의 이름과 목록의 그래프의 번호는 [[positive-definite-coxeter-graph|양의 정부호 콕세터 그래프]], 콕세터 계는 [[coxeter-system|콕세터 계]], 가장 긴 원소 $w_0$은 [[longest-element-of-a-coxeter-group|콕세터 군의 가장 긴 원소]], 푸앵카레 다항식 $\operatorname{Pc}_W(q) \in \mathbb{Z}[q]$는 [[poincare-polynomial-of-a-coxeter-group|콕세터 군의 푸앵카레 다항식]], $g_k = 1 + q + \cdots + q^{k-1}$($k \ge 1$)은 [[poincare-polynomials-of-the-classical-types|고전형의 푸앵카레 다항식]]의 것이다. $W$는 콕세터 계의 군이다. [[classification-of-finite-coxeter-groups|유한 콕세터 군의 분류]]의 (2)에 의해 아래의 형의 콕세터 계에서 $W$는 유한군이다.

다음이 성립한다.

1. (**위수**) 콕세터 계의 형에 따라 $|W|$와 $\operatorname{len}(w_0)$은 다음과 같다.

   | 형 | $\lvert W \rvert$ | $\operatorname{len}(w_0)$ |
   |---|---|---|
   | $\mathrm{E}_6$ | $51840$ | $36$ |
   | $\mathrm{E}_7$ | $2903040$ | $63$ |
   | $\mathrm{E}_8$ | $696729600$ | $120$ |
   | $\mathrm{F}_4$ | $1152$ | $24$ |
   | $\mathrm{H}_3$ | $120$ | $15$ |
   | $\mathrm{H}_4$ | $14400$ | $60$ |

   나머지 형 $\mathrm{A}_n$, $\mathrm{B}_n$, $\mathrm{D}_n$, $\mathrm{I}_2(m)$의 값은 고전형의 푸앵카레 다항식의 (5)에 있다.
2. (**푸앵카레 다항식**) 콕세터 계의 형에 따라 $\operatorname{Pc}_W(q)$는 다음과 같다.
   - $\mathrm{H}_3$형: $g_2g_6g_{10}$
   - $\mathrm{F}_4$형: $g_2g_6g_8g_{12}$
   - $\mathrm{H}_4$형: $g_2g_{12}g_{20}g_{30}$
:::

:::english
Types and the numbering of the graphs of the list, Coxeter systems, the longest element $w_0$, the Poincaré polynomial $\operatorname{Pc}_W(q) \in \mathbb{Z}[q]$ and $g_k = 1 + q + \cdots + q^{k-1}$ ($k \ge 1$) are as in their entries. $W$ is the group of a Coxeter system; for the types below it is finite by the classification.

The following hold.

(1) (**Orders**) According to the type, $|W|$ and $\operatorname{len}(w_0)$ are: $\mathrm{E}_6$: $51840$, $36$; $\mathrm{E}_7$: $2903040$, $63$; $\mathrm{E}_8$: $696729600$, $120$; $\mathrm{F}_4$: $1152$, $24$; $\mathrm{H}_3$: $120$, $15$; $\mathrm{H}_4$: $14400$, $60$. The values for the remaining types $\mathrm{A}_n$, $\mathrm{B}_n$, $\mathrm{D}_n$ and $\mathrm{I}_2(m)$ are in (5) of the entry on the classical types.

(2) (**Poincaré polynomials**) $\operatorname{Pc}_W(q)$ is $g_2g_6g_{10}$ in type $\mathrm{H}_3$, $g_2g_6g_8g_{12}$ in type $\mathrm{F}_4$ and $g_2g_{12}g_{20}g_{30}$ in type $\mathrm{H}_4$.
:::

## 직관

정육면체의 대칭이 몇 개인지 셀 때 꼭짓점 하나를 봅니다. 그 꼭짓점이 갈 수 있는 자리가 $8$개이고, 꼭짓점을 제자리에 둔 채로 할 수 있는 일이 $6$가지이니 $48$개입니다. 원소가 $7$억 개에 가까운 $\mathrm{E}_8$형의 군도 똑같이 셉니다. 꼭짓점 대신 근 하나를 봅니다. 근은 $240$개이고 서로 옮겨지며, 근 하나를 제자리에 두는 원소들은 다시 콕세터 군이 됩니다. 가장 높은 근을 고르면 그 군의 그래프는 원래 그래프에서 점 하나를 지운 것입니다. $\mathrm{E}_8$은 $\mathrm{E}_7$으로, $\mathrm{E}_7$은 $\mathrm{D}_6$으로 내려가고, $\mathrm{D}_6$형의 군은 부호 치환이라 이미 셀 줄 압니다.

푸앵카레 다항식은 원소를 길이별로 나누어 센 것입니다. 이번에는 점 하나를 지우는 대신 모든 부분집합을 한꺼번에 씁니다. 작은 매개 부분군의 다항식을 알면 전체의 다항식이 분수식 하나로 정해지기 때문입니다. 그 분수식은 복잡해 보이지만 답은 $g_k$ 몇 개의 곱으로 떨어집니다. $q = 1$을 넣으면 첨자의 곱이 위수가 됩니다. $2 \cdot 12 \cdot 20 \cdot 30 = 14400$입니다.

## 증명

:::idea
(1)은 닫힌 방에 있는 근 $x$를 하나 잡아 $|W| = |O| \cdot |W_{I(x)}|$를 씁니다. (2)는 번갈은 합의 정리로 $\operatorname{Pc}_W$를 유일하게 정하는 식을 얻은 뒤, 적은 곱이 그 식을 만족하는지 확인합니다. 확인에는 $g_{2k} = (1 + q^k)g_k$와 다항식 하나 $N(q)$를 되풀이해 씁니다.
:::

:::hint
가장 높은 근은 모든 단순근과의 내적이 $0$ 이상입니다. 내적이 $0$이 아닌 단순근은 $\mathrm{E}_8$형에서 몇 개인가요?
:::

:::hint
$N(q) = q^8 + q^7 - q^5 - q^4 - q^3 + q + 1$이면 $(1 - q + q^2)N(q) = 1 - q^5 + q^{10}$입니다. 여기에 $1 + q^5$을 곱해 보세요.
:::

:::proof
**(1)** 형이 같은 콕세터 계의 군은 동형이고 푸앵카레 다항식도 같으므로([[coxeter-graph|콕세터 그래프]]의 (2), 콕세터 군의 푸앵카레 다항식의 (2)) 형마다 콕세터 계 하나에서 구하면 된다. $\operatorname{len}(w_0)$은 푸앵카레 다항식의 차수이므로 이것도 형으로 정해진다(콕세터 군의 푸앵카레 다항식의 (1)의 (i)). $\Phi$가 반사 근계이고 $\alpha_1, \dots, \alpha_n$이 그 단순계의 원소를 콕세터 그래프가 목록의 그래프와 같도록 번호를 붙인 것이라 하자. $x$가 닫힌 방의 점, $O$가 $x$의 궤도, $I = \{i : \langle x, \alpha_i \rangle = 0\}$이면 [[orbit-lengths|궤도의 점과 길이]]의 (1)에 의해
$$
|W| = |O| \cdot |W_I|
$$
이다. $W_I$는 $M_I$의 콕세터 계의 군이고([[standard-parabolic-subgroup|표준 매개 부분군]]의 (1)) 그 그래프는 $I$ 위의 부분과 동형이다. 또 $\operatorname{len}(w_0)$은 양근의 개수, 곧 $\tfrac{1}{2}|\Phi|$이다([[coxeter-presentation-of-a-finite-reflection-group|유한 반사군의 콕세터 표시]]의 (2), 콕세터 군의 가장 긴 원소의 (2), [[simple-system-of-a-reflection-root-system|단순계와 양근]]의 (1)의 (i)).

*$\mathrm{E}$형과 $\mathrm{F}_4$형.* [[exceptional-root-systems|예외형 근계와 분류의 완성]]의 (1)–(4)의 근계와 밑을 쓰고, $x$를 그 항목의 (7)의 가장 높은 근 $\theta$라 하자. 콕세터 그래프는 목록의 것이고(콕세터 그래프의 (4)) [[irreducible-root-system|기약 근계와 가장 높은 근]]의 (5)의 (i)에 의해 $\theta$는 닫힌 방의 점이다. 군의 원소는 길이를 보존하므로, 같은 항목의 (4)에 의해 $O$는 길이가 $\theta$와 같은 근 전체이다. $\mathrm{E}$형의 근은 길이의 제곱이 모두 $2$이므로 $O = \Phi$이고, $\mathrm{F}_4$형에서 $\theta = e_1 + e_2$이므로 $O$는 길이의 제곱이 $2$인 근 $\pm e_i \pm e_j$ $24$개이다. $\theta$와 단순근의 내적을 계산하면 $0$이 아닌 것은 하나뿐이다.

| 형 | $\theta$ | $\langle \theta, \alpha_i \rangle \ne 0$인 $i$ | $I$ 위의 부분 |
|---|---|---|---|
| $\mathrm{E}_6$ | $\tfrac{1}{2}(e_1 - e_2 - e_3 + e_4 + \cdots + e_8)$ | $2$ | $\mathrm{A}_5$형 |
| $\mathrm{E}_7$ | $e_1 - e_2$ | $1$ | $\mathrm{D}_6$형 |
| $\mathrm{E}_8$ | $e_1 + e_2$ | $8$ | $\mathrm{E}_7$형 |
| $\mathrm{F}_4$ | $e_1 + e_2$ | $1$ | $\mathrm{B}_3$형 |

$\mathrm{E}$형에서 $i \ge 3$이면 $\alpha_i = e_{10-i} - e_{11-i}$이므로 $\langle \theta, \alpha_i \rangle$는 $\theta$의 이웃한 두 좌표의 차이고, $\alpha_2 = e_7 + e_8$, $\alpha_1 = \tfrac{1}{2}(e_1 - e_2 - \cdots - e_7 + e_8)$이다. $\mathrm{E}_6$형에서 $\langle \theta, \alpha_1 \rangle = \tfrac{1}{4}(1 + 1 + 1 - 4 + 1) = 0$, $\langle \theta, \alpha_2 \rangle = 1$이고, $\mathrm{E}_7$형에서 $\langle \theta, \alpha_1 \rangle = 1$, $\mathrm{E}_8$형에서 $\langle \theta, \alpha_1 \rangle = 0$, $\langle \theta, \alpha_8 \rangle = \langle \theta, e_2 - e_3 \rangle = 1$이다. $\mathrm{E}_6$의 그래프에서 $2$를 지우면 $1, 3, 4, 5, 6$이 한 줄로 남고, $\mathrm{E}_7$의 그래프에서 $1$을 지우면 줄 $7, 6, 5, 4$의 끝 $4$에 $2$와 $3$이 붙은 $\mathrm{D}_6$형이 남으며, $\mathrm{E}_8$의 그래프에서 $8$을 지우면 $\mathrm{E}_7$이 남는다. $\mathrm{F}_4$의 그래프에서 $1$을 지우면 $\{2, 3\}$의 표가 $4$인 줄 $4, 3, 2$가 남는다. $\mathrm{A}_5$, $\mathrm{D}_6$, $\mathrm{B}_3$형의 군의 위수는 고전형의 푸앵카레 다항식의 (5)에 의해 $720$, $2^5 \cdot 720 = 23040$, $48$이므로
$$
\begin{aligned}
\mathrm{E}_6&: & 72 \cdot 720 &= 51840, \\
\mathrm{E}_7&: & 126 \cdot 23040 &= 2903040, \\
\mathrm{E}_8&: & 240 \cdot 2903040 &= 696729600, \\
\mathrm{F}_4&: & 24 \cdot 48 &= 1152
\end{aligned}
$$
이다. 근의 개수는 $72$, $126$, $240$, $48$이므로 $\operatorname{len}(w_0)$은 $36$, $63$, $120$, $24$이다.

*$\mathrm{H}_3$형.* [[root-system-h3|H₃형 반사 근계]]의 $\Phi(\mathrm{H}_3)$과 $\alpha_1, \alpha_2, \alpha_3$을 쓴다. 그 항목의 (2)와 (3)에 의해 콕세터 그래프는 $\mathrm{H}_3$이다. $x = e_4$라 하면 $\langle x, \alpha_i \rangle$는 차례로 $0$, $\tfrac{1}{2}(\gamma - 1)$, $0$이고($\gamma = \tfrac{1 + \sqrt{5}}{2} > 1$) $x$는 닫힌 방의 점이며 $I = \{1, 3\}$이다. $x$는 근이고 근은 한 궤도이므로 $|O| = 30$이다. $m(1, 3) = 2$이므로 고전형의 푸앵카레 다항식의 (5)에 의해 $|W_I| = 4$이고 $|W| = 120$이다. $\operatorname{len}(w_0) = 15$이다.

*$\mathrm{H}_4$형.* [[root-system-h4|H₄형 반사 근계]]의 $\Phi(\mathrm{H}_4)$와 $\alpha_1, \dots, \alpha_4$를 쓴다. 그 항목의 (2)와 (3)에 의해 콕세터 그래프는 $\mathrm{H}_4$이다. $x = e_1$이라 하면 $\langle x, \alpha_i \rangle$는 차례로 $0$, $0$, $0$, $\tfrac{1}{2}(\gamma - 1)$이므로 $x$는 닫힌 방의 점이고 $I = \{1, 2, 3\}$이다. $I$ 위의 부분은 $\mathrm{H}_3$이고 그 항목의 (4)에 의해 $|O| = 120$이므로 $|W| = 120 \cdot 120 = 14400$이다. $\operatorname{len}(w_0) = 60$이다.

**(2)** 번호는 목록의 그래프의 번호와 같다고 해도 된다. $S = \{1, \dots, n\}$이라 하고 $\mathbb{Z}[q]$의 [[field-of-fractions|분수체]]에서
$$
R = \sum_{I \subseteq S,\, I \ne S} \frac{(-1)^{|I|}}{\operatorname{Pc}_{W_I}(q)}
$$
로 쓰자. [[alternating-sum-over-parabolic-subgroups|매개 부분군에 대한 번갈은 합]]의 (2)와 (3)에 의해 $R \ne 0$이고 $\operatorname{Pc}_W(q)\,R = q^{\operatorname{len}(w_0)} - (-1)^n$이다. 그러므로 진술의 곱을 $P$라 할 때
$$
P\,R = q^{\operatorname{len}(w_0)} - (-1)^n
$$
을 보이면 $P = \operatorname{Pc}_W(q)$이다. $\operatorname{Pc}_{W_\emptyset}(q) = 1$이고, $|I| = 1$이면 $\operatorname{Pc}_{W_I}(q) = g_2$, $I = \{i, j\}$이면 $\operatorname{Pc}_{W_I}(q) = g_2g_{m(i,j)}$이다(고전형의 푸앵카레 다항식의 (1)과 (4)). $|I| = 3$이면 $I$ 위의 부분의 형에서 구하고, 연결되어 있지 않으면 연결 성분의 것을 곱한다(콕세터 군의 푸앵카레 다항식의 (4)).

다음을 되풀이해 쓴다. $k \ge 1$이면 $g_{2k} = (1 + q^k)g_k$이고 $(q - 1)g_k = q^k - 1$이다. $u = 1 - q + q^2$, $v = 1 + q^2$이라 하면 $1 + q^3 = g_2u$이고
$$
\begin{aligned}
g_4 &= g_2v, \\
g_6 &= g_2g_3u, \\
g_{10} &= (1 + q^5)g_5
\end{aligned}
$$
이다. 또
$$
\begin{aligned}
N(q) &= q^8 + q^7 - q^5 - q^4 \\
&\quad - q^3 + q + 1
\end{aligned}
$$
이라 하면 $u\,N(q) = 1 - q^5 + q^{10}$이므로 다음이 성립한다. $(*)$
$$
u(1 + q^5)N(q) = 1 + q^{15}
$$
마지막으로 $(g_2 - 1)(g_2 - 3) = q(q - 2)$이므로 다음이 성립한다. $(**)$
$$
1 - \frac{4}{g_2} + \frac{3}{g_2^2} = \frac{q(q - 2)}{g_2^2}
$$

*$\mathrm{H}_3$형.* $n = 3$이고 $m(1, 2) = 5$, $m(2, 3) = 3$, $m(1, 3) = 2$이므로
$$
\begin{aligned}
R &= 1 - \frac{3}{g_2} + \frac{1}{g_2^2} \\
&\quad + \frac{1}{g_2g_3} + \frac{1}{g_2g_5}
\end{aligned}
$$
이다. $g_2^2 - 3g_2 + 1 = q^2 - q - 1$이므로
$$
\begin{aligned}
&g_2^2g_3g_5\,R \\
&\quad = (q^2 - q - 1)g_3g_5 + g_2(g_3 + g_5)
\end{aligned}
$$
이다. 여기서
$$
\begin{aligned}
g_3g_5 &= 1 + 2q + 3q^2 + 3q^3 \\
&\quad + 3q^4 + 2q^5 + q^6, \\
g_2(g_3 + g_5) &= 2 + 4q + 4q^2 \\
&\quad + 3q^3 + 2q^4 + q^5
\end{aligned}
$$
이고, 전개하면 $g_2^2g_3g_5\,R = N(q)$이다. $P = g_2g_6g_{10} = g_2^2g_3g_5\,u(1 + q^5)$이므로 $(*)$에 의해 $P\,R = u(1 + q^5)N(q) = q^{15} + 1$이다.

*$\mathrm{F}_4$형.* $n = 4$이고 $m(1, 2) = m(3, 4) = 3$, $m(2, 3) = 4$이며 나머지 세 쌍에서는 $2$이다. $\{1, 2, 3\}$과 $\{2, 3, 4\}$ 위의 부분은 $\mathrm{B}_3$형이고, $\{1, 2, 4\}$와 $\{1, 3, 4\}$ 위의 부분은 $\mathrm{A}_2$형과 $\mathrm{A}_1$형으로 나뉜다. $(**)$를 쓰면
$$
\begin{aligned}
R &= \frac{q(q - 2)}{g_2^2} + \frac{2}{g_2g_3} + \frac{1}{g_2g_4} \\
&\quad - \frac{2}{g_2g_4g_6} - \frac{2}{g_2^2g_3}
\end{aligned}
$$
이다. $p = 1 + q^3$이라 하면 $g_6 = p\,g_3$, $g_2g_4g_6 = g_2^2\,v\,p\,g_3$이므로
$$
\begin{aligned}
&g_2g_4g_6\,R \\
&\quad = p\,(vD + g_3) - 2, \\
&D = q(q - 2)g_3 + 2g_2 - 2
\end{aligned}
$$
이다. $D = q^2(q^2 - q - 1)$이므로 $vD + g_3$은 $q^6 - q^5 - q^3 + q + 1$이고
$$
\begin{aligned}
&g_2g_4g_6\,R \\
&\quad = q^9 - q^8 - q^5 + q^4 + q - 1 \\
&\quad = (q - 1)(q^8 - q^4 + 1)
\end{aligned}
$$
이다. $P = g_2g_6g_8g_{12}$이고 $g_8 = (1 + q^4)g_4$이므로
$$
\begin{aligned}
P\,R &= (1 + q^4)g_{12} \\
&\quad \cdot (q - 1)(q^8 - q^4 + 1) \\
&= (q^{12} - 1)(1 + q^{12}) \\
&= q^{24} - 1
\end{aligned}
$$
이다.

*$\mathrm{H}_4$형.* $n = 4$이고 $m(1, 2) = 5$, $m(2, 3) = m(3, 4) = 3$이며 나머지 세 쌍에서는 $2$이다. $\{1, 2, 3\}$ 위의 부분은 $\mathrm{H}_3$형, $\{2, 3, 4\}$ 위의 부분은 $\mathrm{A}_3$형이다. $\{1, 2, 4\}$ 위의 부분은 $\mathrm{I}_2(5)$형과 $\mathrm{A}_1$형으로, $\{1, 3, 4\}$ 위의 부분은 $\mathrm{A}_1$형과 $\mathrm{A}_2$형으로 나뉜다. $(**)$와 앞에서 구한 $\mathrm{H}_3$형의 다항식을 쓰면
$$
\begin{aligned}
R &= \frac{q(q - 2)}{g_2^2} + \frac{2}{g_2g_3} + \frac{1}{g_2g_5} \\
&\quad - \frac{1}{g_2g_6g_{10}} - \frac{1}{g_2g_3g_4} \\
&\quad - \frac{1}{g_2^2g_5} - \frac{1}{g_2^2g_3}
\end{aligned}
$$
이다. $s = 1 + q^5$이라 하면 $g_4g_6g_{10} = g_2^2\,v\,u\,s\,g_3g_5$이다. 이것을 $R$에 곱하고 $2g_2g_5 - g_5 = (2q + 1)g_5$, $g_2g_3 - g_3 = qg_3$을 쓰면
$$
\begin{aligned}
&g_4g_6g_{10}\,R = us\,(vB - g_5) - v, \\
&B = q(q - 2)g_3g_5 \\
&\qquad + (2q + 1)g_5 + qg_3
\end{aligned}
$$
이다. 전개하면
$$
\begin{aligned}
B &= q^8 - q^6 - q^5 \\
&\quad + q^2 + 2q + 1, \\
vB - g_5 &= q^{10} - q^7 - q^6 - q^5 \\
&\quad + q^3 + q^2 + q, \\
us &= q^7 - q^6 + q^5 \\
&\quad + q^2 - q + 1
\end{aligned}
$$
이고
$$
\begin{aligned}
&g_4g_6g_{10}\,R \\
&\quad = q^{17} - q^{16} + q^{15} - q^{14} \\
&\qquad - q^{11} + q^{10} - q^9 + q^8 \\
&\qquad - q^7 + q^6 + q^3 - q^2 + q - 1 \\
&\quad = (q - 1)N(q^2)
\end{aligned}
$$
이다. $P = g_2g_{12}g_{20}g_{30}$이고 $g_{12} = (1 + q^6)g_6$, $g_{20} = (1 + q^{10})g_{10}$, $g_4 = g_2v$, $1 + q^6 = v(1 - q^2 + q^4)$이므로
$$
\begin{aligned}
P\,R &= (1 - q^2 + q^4)(1 + q^{10}) \\
&\quad \cdot g_{30}(q - 1)N(q^2)
\end{aligned}
$$
이다. $(*)$의 $q$에 $q^2$을 넣으면 $(1 - q^2 + q^4)(1 + q^{10})N(q^2) = 1 + q^{30}$이므로 $P\,R = (1 + q^{30})(q^{30} - 1) = q^{60} - 1$이다.
:::

## 예시와 반례

:::example[$\mathrm{H}_3$형의 원소를 길이별로 세기]
$g_2g_6g_{10}$을 전개한 계수는 상수항부터 차례로
$$
1, 3, 5, 7, 9, 11, 12, 12
$$
이고 그 뒤로는 같은 수가 거꾸로 이어집니다. 합은 $2(1 + 3 + 5 + 7 + 9 + 11 + 12 + 12) = 120$입니다. 이 군의 원소 $120$개를, 생성원인 세 거울만 써서 만들 때 가장 적게 몇 번 비추어야 하는지로 나눈 것입니다. 길이가 $15$인 것은 하나뿐입니다.
:::

:::example[위수의 번갈은 합으로 검산하기]
[[alternating-sum-over-parabolic-subgroups|매개 부분군에 대한 번갈은 합]]의 (4)에 의해 $\mathrm{H}_3$형에서
$$
\begin{aligned}
&1 - \frac{3}{2} + \frac{1}{10} + \frac{1}{6} + \frac{1}{4} \\
&\quad = \frac{1}{60} = \frac{2}{120}
\end{aligned}
$$
입니다. $n$이 짝수인 $\mathrm{F}_4$형과 $\mathrm{H}_4$형에서는 같은 합이 $0$이어서 위수를 알려 주지 않습니다. 이때는 $q$를 남겨 둔 식이 필요합니다.
:::

:::counterexample[$\mathrm{F}_4$형에서 근의 개수를 그대로 곱하면]
$\mathrm{F}_4$형의 근은 $48$개이지만 $|W|$는 $48 \cdot 48$이 아닙니다. 긴 근과 짧은 근은 길이가 다르므로 서로 옮겨지지 않고, $\theta$의 궤도에는 긴 근 $24$개만 있습니다. 궤도와 안정자로 위수를 셀 때는 한 궤도에 드는 것만 세어야 합니다.
:::

:::counterexample[위수가 같다고 형이 같지는 않다]
$\mathrm{H}_3$형과 $\mathrm{A}_4$형의 군은 원소가 모두 $120$개이지만 형이 다릅니다. $\mathrm{A}_4$형에서는 $\operatorname{len}(w_0) = 10$이고 $\operatorname{Pc}_W(q) = g_2g_3g_4g_5$입니다.
:::

## 확인 질문

:::check[$\mathrm{E}_8$형의 군에서 근 하나를 고정하는 원소는 몇 개인가?]
$696729600 / 240 = 2903040$개입니다. $\mathrm{E}_7$형의 군의 위수와 같습니다. 모든 근이 한 궤도에 있으므로 어느 근을 골라도 개수가 같습니다.
:::

:::check[$\mathrm{H}_4$형에서 길이가 $2$인 원소는 몇 개인가?]
$g_2g_{12}g_{20}g_{30}$에서 $q^2$의 계수는, $q^3$ 이상을 버리면 $(1 + q)(1 + q + q^2)^3$의 $q^2$의 계수와 같습니다. $(1 + q + q^2)^3 = 1 + 3q + 6q^2 + \cdots$이므로 $6 + 3 = 9$개입니다. 직접 세어도 $s_is_j$($i \ne j$) $12$개 가운데 $m(i, j) = 2$인 세 쌍에서 둘씩 같아지므로 $12 - 3 = 9$개입니다.
:::
