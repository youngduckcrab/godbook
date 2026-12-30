---
title: 지속성 가군의 바코드
title_en: Barcode of a Persistence Module
aliases: [바코드, 지속성 가군, 지속 가군, 바코드와 계수, 지속성 가군의 분류, persistence module, barcode, persistence barcode, rank invariant]
kind: theorem
field: ring-theory
msc: ["16G20", "55N31"]
level: undergrad
summary: 벡터공간을 한 방향의 선형사상으로 이은 열은 구간들의 모임인 바코드 하나로 정해진다. 구간마다의 개수는 두 자리 사이의 합성 사상의 계수 네 개를 더하고 빼서 구하고, 그래서 두 열이 동형인지는 계수만 견주면 알 수 있다. 화살표의 방향이 섞이면 이것은 성립하지 않는다.
requires: [field, quiver, representation-of-a-quiver, interval-representations, krull-schmidt-theorem, direct-sum-of-quiver-representations, rank-nullity-over-a-field]
proof: full
sources:
  - ref: carlsson-de-silva-zigzag-persistence
    loc: "1.2절, p.2; Definition 2.6, Remark, p.7; Proposition 2.8, p.8; Caution 2.9, Example 2.10, p.8–9; Example 3.4, p.11; Example 3.16, Theorem 3.19, p.15; Theorem 5.3, p.24"
    checked: original
    note: "출처는 바코드를 양 끝을 포함하는 정수 구간의 중복집합으로 정하고, 보통의 표기에서는 $[b, d]$ 대신 반열린구간 $[b, d + 1)$을 쓴다고 적는다. Proposition 2.8 은 $V_p \\to V_q$가 $0$이 아니라는 것과, $V$를 $[p, q]$로 제한한 것이 $\\mathbb{I}(p, q)$와 동형인 직합인자를 갖는다는 것을 포함한 네 조건이 같다는 것이다. (1)은 이것을 직합인자의 개수와 계수의 등식으로 적은 꼴이다. Caution 2.9 는 방향이 섞이면 $\\mathbb{I}(p, q)$와 동형인 부분가군이 있어도 그런 직합인자는 없을 수 있다는 것이고, Example 2.10 이 그 예이다. 반례 '화살표의 방향이 섞이면 사상의 계수가 표현을 정하지 못하는 경우'의 $V$는 Example 2.10 과 같은 두 구간의 직합을 화살표의 방향이 반대인 퀴버에서 본 것이다. (2)의 식은 (1)에서 뺄셈으로 얻는다. Theorem 5.3 은 한 꼭짓점의 공간에 놓인 두 여과의 교집합의 차원 넷을 더하고 빼서 그 꼭짓점을 포함하는 구간의 중복도를 세며, 방향이 섞인 경우에도 쓰는 식이다. Example 3.4 는 예시 '길이가 1이나 2일 때'의 $n = 2$에서 상과 그 몫을 다룬다. 확인 질문 '모든 사상이 단사인 지속성 가군의 막대는 어떤 모양일까요?'의 답은 화살표가 모두 앞으로 갈 때의 Theorem 3.19 이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체에서의 전수 검산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]], $n$은 자연수이고 $Q$는 꼭짓점이 $1, \dots, n$인 한 방향인 [[quiver|한 줄 퀴버]]이다. 곧 화살표는 $a_k : k \to k + 1$($1 \le k \le n - 1$)이다. 표현과 동형은 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것이고, 구간 $[i, j]$와 구간 표현 $\mathsf{M}_{[i,j]}$는 [[interval-representations|구간 표현과 한 줄 퀴버의 표현의 분류]]의 것, 직합 중복도는 [[krull-schmidt-theorem|크룰–슈미트 정리]]의 (4)의 것, 선형사상의 계수 $\operatorname{rank}$는 [[rank-nullity-over-a-field|체 위의 계수와 차원 정리]]의 (1)의 것이다.

**지속성 가군.** $Q$의 유한차원 표현 $V$를 길이 $n$인 **지속성 가군**(persistence module)이라 한다. 곧 유한차원 벡터공간과 선형사상의 열
$$
V_1 \xrightarrow{V_{a_1}} V_2 \xrightarrow{V_{a_2}} \cdots \xrightarrow{V_{a_{n-1}}} V_n
$$
이다. $1 \le i \le j \le n$에 대하여 $V_{i,j} = V_{a_{j-1}} \circ \cdots \circ V_{a_i} : V_i \to V_j$로 쓴다. $V_{i,i}$는 $V_i$의 항등함수이다.

**바코드.** 구간 $[i, j]$마다 $\operatorname{mult}_{\mathsf{M}_{[i,j]}}(V)$를 $m_{i,j}(V)$로 쓰고, 구간에 이 수를 대응시키는 함수를 $V$의 **바코드**(barcode)라 한다. $m_{i,j}(V) = m \ge 1$이면 구간 $[i, j]$가 $V$의 바코드에 $m$번 나온다고 하고, 그 하나하나를 **막대**(bar)라 한다. $i$에서 태어나 $j$까지 사는 막대이다.

**계수.** $1 \le i \le j \le n$이면 $r_{i,j}(V) = \operatorname{rank} V_{i,j}$로 두고, $i \le j$인 정수 $i$, $j$가 $i < 1$이거나 $j > n$이면 $r_{i,j}(V) = 0$으로 둔다.

다음이 성립한다. $V$, $V'$은 길이 $n$인 지속성 가군이고 $1 \le i \le j \le n$이다.

1. (바코드에서 계수로) $r_{i,j}(V)$는 구간 $[i, j]$를 포함하는 막대의 개수이다. 곧
   $$
   r_{i,j}(V) = \sum_{k=1}^{i} \sum_{l=j}^{n} m_{k,l}(V)
   $$
   이다. 특히 $\dim_F V_i$는 $i$를 포함하는 막대의 개수이다.
2. (계수에서 바코드로)
   $$
   \begin{aligned}
   m_{i,j}(V) &= r_{i,j}(V) \\
   &\quad - r_{i-1,j}(V) \\
   &\quad - r_{i,j+1}(V) \\
   &\quad + r_{i-1,j+1}(V)
   \end{aligned}
   $$
   이다.
3. (분류) $V \cong V'$인 것, 두 바코드가 같은 것, 모든 $1 \le i \le j \le n$에서 $r_{i,j}(V) = r_{i,j}(V')$인 것은 서로 같다. 구간마다 $0$ 이상인 정수를 하나씩 정하면, 그것을 바코드로 갖는 지속성 가군이 있다.
:::

:::english
$F$ is a field, $n$ is a natural number and $Q$ is the line quiver with vertices $1, \dots, n$ whose arrows all point one way: $a_k : k \to k + 1$ ($1 \le k \le n - 1$). Representations and isomorphisms are those of the item on representations of a quiver, intervals $[i, j]$ and interval representations $\mathsf{M}_{[i,j]}$ are those of the item on interval representations, multiplicities are those of (4) of the Krull–Schmidt theorem, and the rank of a linear map is that of (1) of the item on rank and nullity over a field.

**Persistence modules.** A finite-dimensional representation $V$ of $Q$ is called a persistence module of length $n$. It is a sequence of finite-dimensional vector spaces and linear maps
$$
V_1 \xrightarrow{V_{a_1}} V_2 \xrightarrow{V_{a_2}} \cdots \xrightarrow{V_{a_{n-1}}} V_n.
$$
For $1 \le i \le j \le n$ write $V_{i,j} = V_{a_{j-1}} \circ \cdots \circ V_{a_i} : V_i \to V_j$; $V_{i,i}$ is the identity of $V_i$.

**Barcodes.** For each interval $[i, j]$ write $m_{i,j}(V)$ for $\operatorname{mult}_{\mathsf{M}_{[i,j]}}(V)$; the function sending an interval to this number is the barcode of $V$. If $m_{i,j}(V) = m \ge 1$, we say that $[i, j]$ occurs $m$ times in the barcode of $V$, and each occurrence is called a bar. It is a bar born at $i$ and living up to $j$.

**Ranks.** For $1 \le i \le j \le n$ put $r_{i,j}(V) = \operatorname{rank} V_{i,j}$, and for integers $i \le j$ with $i < 1$ or $j > n$ put $r_{i,j}(V) = 0$.

The following hold. $V$, $V'$ are persistence modules of length $n$ and $1 \le i \le j \le n$.

1. (From the barcode to ranks) $r_{i,j}(V)$ is the number of bars containing the interval $[i, j]$:
   $$
   r_{i,j}(V) = \sum_{k=1}^{i} \sum_{l=j}^{n} m_{k,l}(V).
   $$
   In particular $\dim_F V_i$ is the number of bars containing $i$.
2. (From ranks to the barcode)
   $$
   \begin{aligned}
   m_{i,j}(V) &= r_{i,j}(V) \\
   &\quad - r_{i-1,j}(V) \\
   &\quad - r_{i,j+1}(V) \\
   &\quad + r_{i-1,j+1}(V).
   \end{aligned}
   $$
3. (Classification) The following are equivalent: $V \cong V'$; the two barcodes are equal; $r_{i,j}(V) = r_{i,j}(V')$ for all $1 \le i \le j \le n$. For any choice of a non-negative integer for each interval there is a persistence module having it as its barcode.
:::

## 직관

지속성 가군은 시간이 흐르며 변하는 벡터공간입니다. $V_i$는 시각 $i$의 상태이고 화살표는 다음 시각으로 옮기는 규칙입니다. 바코드는 이 변화를 막대로 그린 것입니다. 막대 하나는 어느 시각에 새로 생겨 어느 시각까지 살아 있다가 사라지는 벡터 하나입니다. 시각 $i$에서 세로로 선을 그으면 만나는 막대의 개수가 $\dim_F V_i$입니다.

차원만 보면 시각 $1$의 벡터와 시각 $2$의 벡터가 같은 것인지 알 수 없습니다. 하나가 죽고 다른 하나가 태어나도 차원은 그대로이기 때문입니다. $r_{i,j}$는 시각 $i$에 있던 것 가운데 시각 $j$까지 살아남은 것의 수를 세므로 이것을 구별합니다.

(2)는 세는 문제입니다. $[i, j]$를 포함하는 막대에서 시각 $i - 1$에도 있던 것을 빼면 정확히 $i$에서 태어난 것이 남고, 시각 $j + 1$에도 있는 것을 빼면 정확히 $j$에서 끝나는 것이 남습니다. 두 번 뺀 것, 곧 $i - 1$부터 $j + 1$까지 사는 것을 한 번 더해 줍니다.

## 증명

:::idea
동형인 표현에서는 계수가 같고, 직합에서는 계수가 더해진다. 그러므로 구간 표현에서만 계수를 구하면 된다. (2)는 (1)의 합을 두 번 빼는 것이다.
:::

:::hint
$r_{i,j}(V) - r_{i-1,j}(V)$를 (1)로 쓰면 어떤 막대의 개수가 되는가?
:::

:::proof
**(1)의 증명.** $f : V \to V'$이 동형사상이면 $V'_{i,j} \circ f_i = f_j \circ V_{i,j}$이므로 $f_j$는 $\operatorname{Ran} V_{i,j}$를 $\operatorname{Ran} V'_{i,j}$로 보내는 동형사상이고, $r_{i,j}(V) = r_{i,j}(V')$이다. $V = X^{(1)} \oplus \cdots \oplus X^{(s)}$이면 [[direct-sum-of-quiver-representations|직합]]의 정의에 의해 $V_{i,j}$는 $h$번째 성분에 $X^{(h)}_{i,j}$를 쓰는 사상이므로 그 상은 $\operatorname{Ran} X^{(h)}_{i,j}$들의 직합이고, $r_{i,j}(V) = \sum_{h=1}^{s} r_{i,j}(X^{(h)})$이다. 구간 표현의 항목의 (4)에 의해 $V$는 구간 표현의 직합과 동형이고 $\mathsf{M}_{[k,l]}$은 $m_{k,l}(V)$번 나온다. 그러므로 $r_{i,j}(\mathsf{M}_{[k,l]})$을 구하면 된다.

$k \le i$이고 $j \le l$이면 $i$부터 $j$까지의 꼭짓점이 모두 $[k, l]$에 속하므로 $(\mathsf{M}_{[k,l]})_{i,j}$는 $F$의 항등함수이고 계수는 $1$이다. 그렇지 않으면 $i \notin [k, l]$이거나 $j \notin [k, l]$이다. $i, j \in [k, l]$이면 $k \le i$이고 $j \le l$이기 때문이다. 이때 $V_i$나 $V_j$의 자리에 영공간이 있으므로 계수는 $0$이다. 따라서 $r_{i,j}(V)$는 $1 \le k \le i$이고 $j \le l \le n$인 $m_{k,l}(V)$의 합이다. $j = i$이면 $\operatorname{rank} V_{i,i} = \dim_F V_i$이다.

**(2)의 증명.** $j \le j' \le n + 1$이라 하고
$$
D_{j'} = r_{i,j'}(V) - r_{i-1,j'}(V)
$$
로 두자. $j' \le n$이고 $i \ge 2$이면 (1)에 의해 $D_{j'} = \sum_{l=j'}^{n} m_{i,l}(V)$이다. $j' \le n$이고 $i = 1$이면 $r_{0,j'}(V) = 0$이므로 같은 식이 성립한다. $j' = n + 1$이면 $D_{n+1} = 0$이고, 이것은 항이 없는 합 $\sum_{l=n+1}^{n} m_{i,l}(V)$와 같다. 따라서 모든 경우에
$$
D_j - D_{j+1} = m_{i,j}(V)
$$
이고, 이것이 (2)의 식이다.

**(3)의 증명.** 구간 표현의 항목의 (4)에 의해 $V \cong V'$인 것은 두 바코드가 같은 것이다. 바코드가 같으면 (1)에 의해 모든 $r_{i,j}$가 같고, 모든 $r_{i,j}$가 같으면 (2)에 의해 바코드가 같다. 구간 $[i, j]$마다 $0$ 이상인 정수 $c_{i,j}$가 정해져 있으면, $\mathsf{M}_{[i,j]}$를 $c_{i,j}$개씩 모두 더한 유한 직합은 유한차원 표현이고, 크룰–슈미트 정리의 (4)의 (ii)에 의해 바코드가 $c_{i,j}$이다.
:::

## 예시와 반례

:::example[계수로 바코드 구하기]
$F^2 \xrightarrow{A} F^3 \xrightarrow{B} F^2$에서
$$
\begin{aligned}
A &= \begin{pmatrix} 1 & 1 \\ 0 & 1 \\ 0 & 0 \end{pmatrix}, \\
B &= \begin{pmatrix} 1 & -1 & 0 \\ 0 & 0 & 1 \end{pmatrix}, \\
BA &= \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}
\end{aligned}
$$
라 합시다. 계수는 $r_{1,1} = 2$, $r_{2,2} = 3$, $r_{3,3} = 2$, $r_{1,2} = 2$, $r_{2,3} = 2$, $r_{1,3} = 1$입니다. (2)로 계산하면
$$
\begin{aligned}
m_{1,3} &= 1, \\
m_{1,2} &= 2 - 1 = 1, \\
m_{2,3} &= 2 - 1 = 1, \\
m_{1,1} &= 2 - 2 = 0, \\
m_{2,2} &= 3 - 2 - 2 + 1 = 0, \\
m_{3,3} &= 2 - 2 = 0
\end{aligned}
$$
입니다. 막대는 $[1, 3]$, $[1, 2]$, $[2, 3]$ 하나씩입니다. 시각 $2$를 지나는 막대가 세 개라는 것이 $\dim_F F^3 = 3$과 맞습니다.
:::

:::example[길이가 1이나 2일 때]
$n = 1$이면 막대는 $[1, 1]$뿐이고 $m_{1,1} = \dim_F V_1$입니다. $n = 2$이면 선형사상 $T : V_1 \to V_2$ 하나이고
$$
\begin{aligned}
m_{1,2} &= \operatorname{rank} T, \\
m_{1,1} &= \dim_F V_1 - \operatorname{rank} T, \\
m_{2,2} &= \dim_F V_2 - \operatorname{rank} T
\end{aligned}
$$
입니다. 차례로 상의 차원, 핵의 차원, 상으로 나눈 몫의 차원입니다. $V = 0$이면 막대가 하나도 없습니다.
:::

:::counterexample[차원이 모두 같아도 바코드가 다른 경우]
$F \xrightarrow{i_F} F$의 막대는 $[1, 2]$ 하나이고 $F \xrightarrow{0} F$의 막대는 $[1, 1]$과 $[2, 2]$입니다. 두 시각의 차원은 모두 $1$로 같습니다. $r_{1,2}$만 다릅니다.
:::

:::counterexample[화살표의 방향이 섞이면 사상의 계수가 표현을 정하지 못하는 경우]
$1 \to 2 \leftarrow 3$에서 두 표현
$$
\begin{aligned}
V &= \mathsf{M}_{[1,2]} \oplus \mathsf{M}_{[2,3]}, \\
V' &= \mathsf{M}_{[1,3]} \oplus \mathsf{M}_{[2,2]}
\end{aligned}
$$
를 봅시다. 차원벡터는 모두 $(1, 2, 1)$이고 두 화살표의 사상은 모두 계수가 $1$입니다. 그러나 구간 표현의 항목의 (4)에 의해 동형이 아닙니다. $V$는 평면의 서로 다른 두 직선이고 $V'$은 같은 직선 두 개입니다. $1$에서 $3$으로 가는 합성 사상이 없으므로 $[1, 3]$의 개수를 한 합성의 계수로 셀 수 없습니다.
:::

## 확인 질문

:::check[$r_{i-1,j}(V) \le r_{i,j}(V)$인 까닭은 무엇일까요? ($i \ge 2$)]
$[i - 1, j]$를 포함하는 막대는 $[i, j]$도 포함하기 때문입니다. 선형사상으로 보면 $V_{i-1,j} = V_{i,j} \circ V_{a_{i-1}}$이므로 $\operatorname{Ran} V_{i-1,j} \subseteq \operatorname{Ran} V_{i,j}$입니다.
:::

:::check[모든 사상이 단사인 지속성 가군의 막대는 어떤 모양일까요?]
모두 $[i, n]$ 꼴입니다. $j < n$인 막대 $[i, j]$가 있으면 그 벡터가 $V_j$에서 $V_{j+1}$로 갈 때 $0$이 되기 때문입니다. $V_1 \subseteq V_2 \subseteq \cdots \subseteq V_n$과 같은 부분공간의 열이 이런 경우이고, $[i, n]$의 개수는 $i \ge 2$이면 $\dim_F V_i - \dim_F V_{i-1}$, $i = 1$이면 $\dim_F V_1$입니다.
:::
