---
title: 그래프 위의 무작위 걷기의 평균 귀환 시간
title_en: Mean Recurrence Times of Random Walks on Graphs
aliases: [그래프 위의 걷기의 평균 귀환 시간, 에렌페스트 모형의 평균 귀환 시간, mean recurrence time of a random walk on a graph, mean recurrence times in the Ehrenfest model]
kind: proposition
field: probability
msc: ["60J10", "05C81"]
level: undergrad
summary: 연결 그래프 위의 무작위 걷기에서 꼭짓점 v 의 평균 귀환 시간이 2|E|/deg(v) 이고, v 의 이웃에서 v 까지의 평균 첫 도달 시간을 모두 더하면 2|E| − deg(v) 라는 것을 평균 귀환 시간 정리와 첫걸음 방정식으로 증명한다. 공이 M 개인 에렌페스트 모형에서는 평균 귀환 시간이 2^M/C(M, k − 1) 이고, 공이 하나만 첫째 항아리에 있을 때 그 항아리가 비기까지의 평균 시간이 2^M − 1 이다.
requires: [real-number-arithmetic, sum-over-a-finite-set, matrix, stochastic-matrix, ergodic-and-regular-chains, fixed-vector-of-an-ergodic-chain, examples-of-ergodic-chains, mean-first-passage-and-recurrence-times, mean-passage-time-equations, mean-recurrence-time-theorem, examples-of-mean-passage-times, graph, degree-and-handshake-lemma, components-of-a-graph, binomial-coefficient, random-walk-on-a-graph, ehrenfest-model]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.5절 Mean First Passage Time for Ergodic Chains, Theorem 11.15 (p.455), Example 11.25 (p.456), 소절 Computation 의 에렌페스트 모형 계산 결과 (p.460–461), Example 11.28 (p.461–462), Example 11.24 (p.453–454); 11.3절 Example 11.22 (p.440–441); 11.3절 연습문제 12 (p.443); 11.5절 연습문제 9, 10 (p.467)
    checked: original
    note: "평균 귀환 시간을 고정 확률벡터의 역수로 얻는 것은 출처의 Theorem 11.15(p.455, 'the mean recurrence time for state si is ri = 1/wi')이고, 이 항목은 그것을 이 사이트의 평균 귀환 시간 정리 (1)로 인용한다. (1)은 Example 11.25(p.456)가 미로의 고정 벡터 w = (1/12 1/8 1/12 1/8 1/6 1/8 1/12 1/8 1/12) 의 역수로 r = (12 8 12 8 6 8 12 8 12) 를 적는 계산을 일반 연결 그래프로 옮긴 것이고, 예시 '미로 속의 쥐의 평균 귀환 시간을 차수로 읽기'의 첫 문단이 그 계산이다. 그 w 는 Example 11.22(p.440–441)가 'proportional to the number of entries to each compartment' 로 맞힌 x = (2 3 2 3 4 3 2 3 2) 를 합 24 로 나눈 것이다. 출처의 11장은 꼭짓점·변·차수라는 말을 쓰지 않는다('vertex', 'vertices', 'edge', 'degree' 로 책 전체를 찾으면 11장(p.405–470)에서는 'knowledge' 같은 다른 낱말 속의 글자, p.412 의 원환면 설명의 'edge', p.435 의 'degree of accuracy' 만 나온다). (2)와 (3)은 이 항목이 평균 시간의 첫걸음 방정식 (2)와 악수 보조정리로 얻었다. (4)의 (i)은 Example 11.28(p.461)이 공이 2n 개인 에렌페스트 모형에서 상태 i(첫째 항아리의 공의 수)의 평균 귀환 시간을 ri = 2^{2n}/C(2n, i) 로 적는 것을 공의 수가 홀수인 경우까지 포함해 진술한 것이다. 출처는 상태를 0 부터 번호 붙이고, 이 항목은 상태 k 가 공 k − 1 개인 것으로 읽는다. 출처는 이어서(p.462) 가운데 상태의 r_n 을 √(πn) 으로 어림한다. 예시 '공이 열 개인 에렌페스트 모형'의 평균 귀환 시간은 Example 11.28 의 공식에서 n = 5 인 경우이다. (4)의 (i)을 M = 4 에 쓴 값 16, 4, 8/3, 4, 16 은 소절 Computation(p.461)이 프로그램으로 얻은 r = (16.0000 4.0000 2.6667 4.0000 16.0000) 과 같다. (4)의 (ii)는 소절 Computation(p.460–461)이 공 네 개에서 프로그램 ErgodicChain 으로 얻은 평균 첫 도달 시간 행렬의 (1, 0) 성분 15.0000 이 M = 4 인 경우이다. 확인 질문 '꼭짓점을 한 줄로 이은 그래프에서 끝 바로 옆에서 끝까지 평균 몇 걸음인가?'의 그래프는 n = 6 일 때 11.5절 연습문제 10(p.467)의 동전 맞추기(동전 5 개를 나눠 가진 두 사람이 한 사람이 다 가지면 하나를 돌려준다)의 연쇄와 같다. 그 연습문제는 이 연쇄를 에르고딕 연쇄로 세우고 프로그램으로 살펴보라고 한다. n = 5 일 때의 그래프 위의 무작위 걷기는 11.3절 연습문제 12(p.443)가 술 취한 사람의 걸음을 양 끝에서 되돌아오게 고친 연쇄와 같다. 예시 '미로 속의 쥐의 평균 귀환 시간을 차수로 읽기'의 둘째 문단의 평균 첫 도달 시간은 Example 11.24(p.453–454)가 같은 미로에서 방 5 를 흡수 상태로 바꿔 Nc 로 구하는 평균 첫 도달 시간과 같은 종류의 양이다. 그 Nc 에서 방 5 의 이웃인 방 2, 4, 6, 8 의 값은 모두 5 이고 그 합 20 은 (2)를 방 5 에 쓴 24 − 4 와 같다. 11.5절 연습문제 9(c)(p.467)의 m_ij = d(n − d) 는 원 위의 걸음(p = 1/2 이면 사이클 그래프 위의 무작위 걷기)의 평균 첫 도달 시간이고, 이웃한 두 꼭짓점(d = 1, d = n − 1)에서의 값의 합 2(n − 1) 은 (2)의 2|E| − deg = 2n − 2 와 같다. 반례 '삼각형에 꼭짓점 하나를 단 그래프에서 꼭짓점 3 이 이웃을 다른 확률로 고르는 걷기' 의 둘째 문단의 p ≠ 1/2 인 원 위의 걸음은 같은 연습문제 9 의 연쇄이고, 그 (b)는 극한 벡터 w 를 묻는다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 별 그래프와 에렌페스트(M = 10)의 평균 귀환 시간을 다시 계산."
added: 2026-12-03
---

:::statement
전이행렬과 상태는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, 에르고딕 연쇄는 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 것이다. 평균 첫 도달 시간 $\mu_{i,j}$와 평균 귀환 시간 $\rho_j$는 [[mean-first-passage-and-recurrence-times|평균 첫 도달 시간과 평균 귀환 시간]]의 것이다. 그래프, 변, 이웃 집합 $\Gamma_G(v)$는 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이다. 그래프 위의 무작위 걷기 $P_G$는 [[random-walk-on-a-graph|그래프 위의 무작위 걷기]]의 것이고, 에렌페스트 모형 $E_M$은 [[ehrenfest-model|에렌페스트 모형]]의 것이며, 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이다. (1)–(3)에서 $r$은 자연수이고 $G = (V, E)$는 $V = \{1, \dots, r\}$이며 모든 $v \in V$에서 $\deg_G(v) \ge 1$인 연결 그래프이고, $\mu_{i,j}$와 $\rho_j$는 $P_G$의 것이다.

1. (평균 귀환 시간) 모든 $v \in V$에서
   $$
   \rho_v = \frac{2|E|}{\deg_G(v)}
   $$
   이다.
2. (이웃에서 돌아오는 시간) 모든 $v \in V$에서
   $$
   \sum_{u \in \Gamma_G(v)} \mu_{u,v} = 2|E| - \deg_G(v)
   $$
   이다. 특히 $\deg_G(v) = 1$이고 $\Gamma_G(v) = \{u\}$이면 $\mu_{u,v} = 2|E| - 1$이다.
3. (차수가 모두 같은 그래프) 자연수 $k$에서 모든 $v \in V$의 차수가 $k$이면, 모든 $v \in V$에서 $\rho_v = r$이고 $\sum_{u \in \Gamma_G(v)} \mu_{u,v} = (r - 1)k$이다.
4. (에렌페스트 모형) $M$이 자연수이고 $\mu_{i,j}$와 $\rho_j$가 $E_M$의 것이라 하자.
   - (i) 모든 상태 $k$, 곧 $1 \le k \le M + 1$인 정수 $k$에서
     $$
     \rho_k = \frac{2^M}{C(M, k - 1)}
     $$
     이다. 특히 $\rho_1 = \rho_{M + 1} = 2^M$이다.
   - (ii) $\mu_{2,1} = \mu_{M,M+1} = 2^M - 1$이다.
:::

:::english
Transition matrices and states are as in the entry on probability vectors and transition matrices, and ergodic chains are as in the entry on ergodic chains and regular chains. The mean first passage times $\mu_{i,j}$ and mean recurrence times $\rho_j$ are as in the entry on mean first passage and recurrence times. Graphs, edges and the neighbourhood $\Gamma_G(v)$ are as in the entry on graphs, the degree $\deg_G(v)$ is as in the entry on degree and the handshake lemma, and connected graphs are as in the entry on connected graphs and components. The random walk $P_G$ on a graph is as in the entry on random walks on graphs, the Ehrenfest model $E_M$ is as in the entry on the Ehrenfest model, and the binomial coefficients $C(n, k)$ are as in the entry on binomial coefficients. In (1)–(3), $r$ is a natural number, $G = (V, E)$ is a connected graph with $V = \{1, \dots, r\}$ and $\deg_G(v) \ge 1$ for every $v \in V$, and $\mu_{i,j}$, $\rho_j$ are those of $P_G$.

1. (Mean recurrence times) For every $v \in V$,
   $$
   \rho_v = \frac{2|E|}{\deg_G(v)}.
   $$
2. (Returning from the neighbours) For every $v \in V$,
   $$
   \sum_{u \in \Gamma_G(v)} \mu_{u,v} = 2|E| - \deg_G(v).
   $$
   In particular, if $\deg_G(v) = 1$ and $\Gamma_G(v) = \{u\}$, then $\mu_{u,v} = 2|E| - 1$.
3. (Graphs with all degrees equal) If every $v \in V$ has degree $k$ for a natural number $k$, then $\rho_v = r$ and $\sum_{u \in \Gamma_G(v)} \mu_{u,v} = (r - 1)k$ for every $v \in V$.
4. (Ehrenfest model) Let $M$ be a natural number and let $\mu_{i,j}$, $\rho_j$ be those of $E_M$.
   - (i) For every state $k$, that is, every integer $1 \le k \le M + 1$,
     $$
     \rho_k = \frac{2^M}{C(M, k - 1)}.
     $$
     In particular $\rho_1 = \rho_{M + 1} = 2^M$.
   - (ii) $\mu_{2,1} = \mu_{M,M+1} = 2^M - 1$.
:::

## 직관

연결 그래프 위의 무작위 걷기는 평형에서 변 $\{u, v\}$를 $u$에서 $v$로 건너는 흐름이 $w_u p_{u,v} = \tfrac{\deg_G(u)}{2|E|} \cdot \tfrac{1}{\deg_G(u)} = \tfrac{1}{2|E|}$로, 변과 방향에 관계없이 같습니다. 꼭짓점 $v$로 들어오는 방향은 $\deg_G(v)$개이므로, 평형에서 한 걸음에 $v$에 있을 확률은 $\tfrac{\deg_G(v)}{2|E|}$이고 평균 귀환 시간은 그 역수입니다((1)). 변이 많이 붙은 꼭짓점일수록 자주 돌아옵니다.

$v$를 떠난 걸음은 첫걸음에 이웃 $u$ 가운데 하나로 같은 확률로 가고, 거기서 $v$까지 평균 $\mu_{u,v}$가 걸립니다. 그래서 $\rho_v$는 $1$에 이웃들의 $\mu_{u,v}$의 평균을 더한 것이고, 이것을 (1)과 맞추면 (2)가 나옵니다. 나가는 길이 하나뿐인 꼭짓점 $v$에서는 평균을 낼 것이 없어 $\mu_{u,v} = \rho_v - 1 = 2|E| - 1$입니다. 변이 하나뿐인 그래프($r = 2$)에서는 이 값이 $1$이고, 실제로 $u$에서 한 걸음에 $v$로 갑니다.

에렌페스트 모형은 $M \ge 3$이면 그래프 위의 무작위 걷기가 아니지만(상태 $2$에서 양쪽으로 가는 확률이 $\tfrac{1}{M}$과 $\tfrac{M - 1}{M}$으로 다르다) 같은 방법이 통합니다. 첫째 항아리가 빈 상태의 평형 확률은 $\tfrac{1}{2^M}$로 작고, 그래서 공이 모두 한쪽에 모이는 상태로 돌아오는 데는 평균 $2^M$걸음이 걸립니다. 그 상태에서는 첫걸음이 늘 상태 $2$로 가므로 상태 $2$에서 상태 $1$까지의 평균은 $2^M - 1$입니다((4)의 (ii)).

## 증명

:::idea
에르고딕임과 고정 확률벡터는 무작위 걷기와 에렌페스트 모형의 항목에서 가져오고, (1)과 (4)의 (i)은 평균 귀환 시간 정리로 역수를 취한다. (2)와 (4)의 (ii)는 평균 시간의 첫걸음 방정식의 (2)에서 확률이 $0$인 항을 빼고 (1)과 비교한다.
:::

:::proof
"무작위 걷기 항목", "에렌페스트 항목", "방정식 항목", "정리 항목"은 각각 [[random-walk-on-a-graph|그래프 위의 무작위 걷기]], [[ehrenfest-model|에렌페스트 모형]], [[mean-passage-time-equations|평균 시간의 첫걸음 방정식]], [[mean-recurrence-time-theorem|평균 귀환 시간 정리]]를 뜻한다. 유한집합 위의 합의 성질은 [[sum-over-a-finite-set|유한집합 위의 합]]의 번호로 인용한다.

**(1)의 증명.** $G$는 연결 그래프이므로 무작위 걷기 항목의 (3)에 의해 $P_G$는 에르고딕 연쇄이고, (4)의 (ii)에 의해 그 고정 확률벡터 $w$는 모든 $v$에서 $w_v = \tfrac{\deg_G(v)}{2|E|}$이다. 정리 항목의 (1)에 의해
$$
\rho_v = \frac{1}{w_v} = \frac{2|E|}{\deg_G(v)}
$$
이다.

**(2)의 증명.** $v \in V$라 하고 $P_G$의 성분을 $p_{v,k}$로 쓴다. 방정식 항목의 (2)에 의해
$$
\rho_v = 1 + \sum_{k \ne v} p_{v,k}\, \mu_{k,v}
$$
이다. 여기서 합은 $V - \{v\}$ 위의 합이다. [[graph|그래프]]의 (2)의 (i)에 의해 $v \notin \Gamma_G(v)$이므로 $\Gamma_G(v) \subseteq V - \{v\}$이다. $P_G$의 정의에 의해 $k \in V - \{v\}$가 $\Gamma_G(v)$의 원소가 아니면 $p_{v,k} = 0$이므로, 유한집합 위의 합의 (5)의 (iii)의 등호의 경우에 의해 합을 $\Gamma_G(v)$ 위의 합으로 바꿔도 같다. $u \in \Gamma_G(v)$이면 $p_{v,u} = \tfrac{1}{\deg_G(v)}$이므로 유한집합 위의 합의 (4)의 (i)에 의해
$$
\rho_v = 1 + \frac{1}{\deg_G(v)} \sum_{u \in \Gamma_G(v)} \mu_{u,v}
$$
이다. 이것과 (1)에서
$$
\frac{2|E|}{\deg_G(v)} - 1 = \frac{1}{\deg_G(v)} \sum_{u \in \Gamma_G(v)} \mu_{u,v}
$$
이고, 양변에 $\deg_G(v) \ge 1$을 곱하면
$$
\sum_{u \in \Gamma_G(v)} \mu_{u,v} = 2|E| - \deg_G(v)
$$
이다. $\deg_G(v) = 1$이고 $\Gamma_G(v) = \{u\}$이면 유한집합 위의 합의 (1)의 (iii)에 의해 왼쪽은 $\mu_{u,v}$이고 오른쪽은 $2|E| - 1$이다.

**(3)의 증명.** [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (4)에 의해 $rk = 2|E|$이다. (1)에 의해 $\rho_v = \tfrac{rk}{k} = r$이고, (2)에 의해 $\sum_{u \in \Gamma_G(v)} \mu_{u,v} = rk - k$이고, 이것은 $(r - 1)k$이다.

**(4)의 (i)의 증명.** 에렌페스트 항목의 (2)에 의해 $E_M$은 에르고딕 연쇄이고, (3)에 의해 그 고정 확률벡터 $w$는 모든 상태 $k$에서 $w_k = \tfrac{C(M, k - 1)}{2^M}$이다. $1 \le k \le M + 1$이면 $0 \le k - 1 \le M$이므로 [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(M, k - 1)$은 자연수이다. 정리 항목의 (1)에 의해
$$
\rho_k = \frac{1}{w_k} = \frac{2^M}{C(M, k - 1)}
$$
이다. 이항계수의 (2)에 의해 $C(M, 0) = C(M, M) = 1$이므로 $\rho_1 = \rho_{M + 1} = 2^M$이다.

**(4)의 (ii)의 증명.** $E_M$의 성분을 $e_{i,j}$로 쓴다. 에렌페스트 항목의 (1)에 의해 상태 $1$의 행에서 $0$이 아닌 성분은 $e_{1,2}$뿐이고($1 - 1 = 0$은 상태가 아니다), $E_M$의 정의에서 $k = 1$로 두면 $e_{1,2} = \tfrac{M}{M} = 1$이다. 방정식 항목의 (2)에서 $e_{1,k} = 0$인 항을 빼면 (유한집합 위의 합의 (5)의 (iii)의 등호의 경우와 (1)의 (iii))
$$
\rho_1 = 1 + e_{1,2}\, \mu_{2,1} = 1 + \mu_{2,1}
$$
이고, (i)에 의해 $\rho_1 = 2^M$이므로 $\mu_{2,1} = 2^M - 1$이다.

같은 방법으로, 에렌페스트 항목의 (1)에 의해 상태 $M + 1$의 행에서 $0$이 아닌 성분은 $e_{M+1,M}$뿐이고($M + 2$는 상태가 아니다), $E_M$의 정의에서 $k = M + 1$로 두면 $e_{M+1,M} = \tfrac{M}{M} = 1$이다. 방정식 항목의 (2)에 의해 $\rho_{M+1} = 1 + \mu_{M,M+1}$이고, (i)에 의해 $\rho_{M+1} = 2^M$이므로 $\mu_{M,M+1} = 2^M - 1$이다. $M = 1$이면 상태 $M$은 상태 $1$이고, 이때 $\mu_{1,2} = 1$이다.
:::

## 예시와 반례

:::example[미로 속의 쥐의 평균 귀환 시간을 차수로 읽기]
[[random-walk-on-a-graph|그래프 위의 무작위 걷기]]의 예시 '미로 속의 쥐는 미로 그래프 위의 무작위 걷기'에서 본 것처럼, [[examples-of-ergodic-chains|에르고딕 연쇄의 예]]의 (5)의 미로 속의 쥐 $H$는 차수가 $g_i$이고 변이 $12$개인 연결 그래프 위의 무작위 걷기입니다. (1)에 의해 $\rho_i = \tfrac{24}{g_i}$이므로 방 $1$, $3$, $7$, $9$는 $12$, 방 $2$, $4$, $6$, $8$은 $8$, 방 $5$는 $6$이고, [[examples-of-mean-passage-times|평균 첫 도달 시간과 귀환 시간의 예]]의 (3)과 같습니다.

(2)를 방 $2$에 쓰면, 방 $2$의 이웃은 $1$, $3$, $5$이므로 $\mu_{1,2} + \mu_{3,2} + \mu_{5,2} = 24 - 3 = 21$입니다. 첫걸음 방정식을 풀면 $\mu_{1,2} = \mu_{3,2} = 6$, $\mu_{5,2} = 9$로, 세 값은 같지 않지만 합은 $21$입니다. 방 $1$에 쓰면 이웃은 $2$, $4$이므로 $\mu_{2,1} + \mu_{4,1} = 24 - 2 = 22$이고, 실제로 둘 다 $11$입니다.
:::

:::example[공이 열 개인 에렌페스트 모형]
$M = 10$이면 (4)의 (i)에 의해 공이 모두 한쪽 항아리에 있는 두 상태의 평균 귀환 시간은 $2^{10} = 1024$이고, 공이 다섯 개씩 나뉜 상태 $6$의 평균 귀환 시간은 $C(10, 5) = 252$이므로 $\tfrac{1024}{252} = \tfrac{256}{63}$입니다. 가운데 상태로는 평균 $4$걸음 남짓마다 돌아오지만, 첫째 항아리가 빈 상태로는 평균 $1024$걸음마다 돌아옵니다. (4)의 (ii)에 의해 첫째 항아리에 공이 하나 있을 때 그 항아리가 비기까지는 평균 $1023$걸음이 걸립니다.

공이 네 개이면 (4)의 (ii)는 $\mu_{2,1} = 15$이고, [[examples-of-mean-passage-times|평균 첫 도달 시간과 귀환 시간의 예]]의 (2)에서 첫걸음 방정식으로 얻은 값과 같습니다.
:::

:::counterexample[삼각형에 꼭짓점 하나를 단 그래프에서 꼭짓점 3 이 이웃을 다른 확률로 고르는 걷기]
$V = \{1, 2, 3, 4\}$, $E = \{\{1, 2\}, \{1, 3\}, \{2, 3\}, \{3, 4\}\}$인 그래프에서, 꼭짓점 $3$만 이웃 $4$로 $\tfrac{1}{2}$, 이웃 $1$, $2$로 $\tfrac{1}{4}$씩 가고 나머지 꼭짓점은 $P_G$처럼 움직이는 전이행렬
$$
Q = \begin{pmatrix} 0 & \tfrac{1}{2} & \tfrac{1}{2} & 0 \\ \tfrac{1}{2} & 0 & \tfrac{1}{2} & 0 \\ \tfrac{1}{4} & \tfrac{1}{4} & 0 & \tfrac{1}{2} \\ 0 & 0 & 1 & 0 \end{pmatrix}
$$
을 봅시다. 양수인 성분을 따라 $1 \to 2 \to 3 \to 4 \to 3 \to 1$로 모든 상태를 돌 수 있으므로 에르고딕 연쇄이고, $w = \left(\tfrac{1}{5}, \tfrac{1}{5}, \tfrac{2}{5}, \tfrac{1}{5}\right)$는 $wQ = w$인 확률벡터입니다(첫째 성분은 $\tfrac{1}{5} \cdot \tfrac{1}{2} + \tfrac{2}{5} \cdot \tfrac{1}{4} = \tfrac{1}{5}$). 상세 균형 조건도 성립해($w_3 q_{3,4} = \tfrac{1}{5} = w_4 q_{4,3}$ 등) $Q$는 가역 연쇄입니다. 평균 귀환 시간 정리로 $Q$의 평균 귀환 시간은 $\left(5, 5, \tfrac{5}{2}, 5\right)$인데, 같은 그래프의 $P_G$의 것은 (1)에 의해 $\tfrac{8}{\deg_G(v)}$, 곧 $\left(4, 4, \tfrac{8}{3}, 8\right)$입니다. 변을 따라서만 움직이는 가역 연쇄여도 이웃을 같은 확률로 고르지 않는 이 $Q$에서는 (1)의 공식이 맞지 않습니다.

한편 [[examples-of-ergodic-chains|에르고딕 연쇄의 예]]의 (6)의 원 위의 걸음은 $p \ne \tfrac{1}{2}$이면 이웃을 같은 확률로 고르지 않지만, 그 (6)의 (i)에 의해 $w$가 균등하므로 평균 귀환 시간이 모두 $r$이고, 원 그래프에서 $\tfrac{2|E|}{\deg_G(v)} = \tfrac{2r}{2}$와 우연히 같습니다.
:::

## 확인 질문

:::check[별 모양 그래프에서 가운데와 잎의 평균 귀환 시간은?]
$n \ge 2$이고 $V = \{1, \dots, n\}$, $E = \{\{1, v\} : 2 \le v \le n\}$이면 $|E| = n - 1$, $\deg_G(1) = n - 1$이고 $v \ge 2$이면 $\deg_G(v) = 1$입니다. 모든 잎이 $1$과 인접하므로 연결 그래프입니다. (1)에 의해 $\rho_1 = \tfrac{2(n - 1)}{n - 1} = 2$이고 잎은 $\rho_v = 2(n - 1)$입니다. 가운데에서 잎으로 간 걸음은 다음 걸음에 반드시 가운데로 돌아오므로 $\rho_1 = 2$는 직접 봐도 맞습니다. (2)에 의해 가운데에서 정해진 잎 $v$까지는 $\mu_{1,v} = 2(n - 1) - 1 = 2n - 3$걸음이 걸립니다.
:::

:::check[꼭짓점을 한 줄로 이은 그래프에서 끝 바로 옆에서 끝까지 평균 몇 걸음인가?]
$n \ge 2$이고 $V = \{1, \dots, n\}$, $E = \{\{k, k + 1\} : 1 \le k \le n - 1\}$이면 $|E| = n - 1$이고 꼭짓점 $1$의 이웃은 $2$ 하나뿐입니다. (2)에 의해 $\mu_{2,1} = 2(n - 1) - 1 = 2n - 3$이고, (1)에 의해 $\rho_1 = 2(n - 1)$입니다. $n = 5$이면 [[random-walk-on-a-graph|그래프 위의 무작위 걷기]]의 확인 질문에서 본 것처럼 $P_G$는 [[examples-of-ergodic-chains|에르고딕 연쇄의 예]]의 (4)의 양 끝에서 되돌아오는 걸음 $B$이고 $\mu_{2,1} = 7$, $\rho_1 = 8$입니다.
:::
